function renderDashboard(){
  const avg = average();

  if(byId('dashScore')) byId('dashScore').textContent = avg + '%';

  if(byId('skillBars')){
    byId('skillBars').innerHTML = skills.map(s => {
      const score = answers[s.key];
      return `
        <p><b>${escapeHTML(s.label)}</b> <span style="float:right">${score}%</span></p>
        <div class="bar-bg"><div class="bar" style="width:${score}%"></div></div>
      `;
    }).join('');
  }

  const gaps = getGaps();
  if(byId('gapList')){
    byId('gapList').innerHTML = gaps.slice(0,3).map(g => {
      const course = courses.find(c => c.skill === g.key);
      const banner = course ? `
        <div class="white-card">
          <h3>แนะนำคอร์ส: ${escapeHTML(course.title)}</h3>
          <p>${escapeHTML(course.desc)}</p>
          <p class="price">${baht(course.price)} บาท</p>
          <button class="btn" data-add-course="${course.id}">เพิ่มลงตะกร้า</button>
        </div>
      ` : '';
      return `<p><b>${escapeHTML(g.label)}</b> ยังขาด ${g.gap}% เมื่อเทียบกับตลาดแรงงาน</p>${banner}`;
    }).join('');
  }
}

function renderCharts(){
  renderDashboard();

  const ctx = byId('radarChart');
  if(!ctx || typeof Chart === 'undefined') return;

  if(radarChart) radarChart.destroy();

  radarChart = new Chart(ctx, {
    type:'radar',
    data:{
      labels:skills.map(s => s.label),
      datasets:[
        {
          label:'ผู้ใช้',
          data:skills.map(s => answers[s.key]),
          borderColor:'#271f66',
          backgroundColor:'rgba(39,31,102,.18)'
        },
        {
          label:'ตลาดแรงงาน',
          data:skills.map(s => s.market),
          borderColor:'#1dbea0',
          backgroundColor:'rgba(29,190,160,.20)'
        }
      ]
    },
    options:{ responsive:true, scales:{ r:{ min:0, max:100 } } }
  });
}

function renderCareer(){
  if(!byId('careerTable')) return;

  const avg = average();
  const career = [
    ['AI Content Creator', Math.min(98, avg + 25), 'คอร์ส Prompt + บริษัทลงประกาศงาน'],
    ['UX Researcher', Math.min(92, avg + 13), 'คอร์ส UX + ติว Portfolio'],
    ['Data Analyst', Math.min(88, avg + 6), 'คอร์ส SQL / Power BI'],
    ['Digital Marketing', Math.min(86, avg + 10), 'คอร์ส AI Marketing']
  ].sort((a,b)=>b[1]-a[1]);

  byId('careerTable').innerHTML = career.map(c => `
    <tr>
      <td><b>${c[0]}</b></td>
      <td><span class="badge">${c[1]}%</span></td>
      <td>${c[2]}</td>
    </tr>
  `).join('');
}

function renderLearning(){
  if(!byId('moduleList')) return;

  byId('moduleList').innerHTML = modules.map((m,i) => `
    <div class="white-card">
      <span class="badge">${m[1]}</span>
      <h2 style="margin-top:12px">${i+1}. ${m[0]}</h2>
      <p>${m[2]}</p>
      <p>⏱ ${m[3]}</p>
    </div>
  `).join('');
}

function renderTeacherChart(){
  const ctx = byId('teacherSkillChart');
  if(!ctx || typeof Chart === 'undefined') return;

  const data = [
    { label:'Prompt Engineering', gap:78 },
    { label:'SQL', gap:74 },
    { label:'Data Visualization', gap:70 },
    { label:'AI Ethics', gap:62 },
    { label:'Python', gap:58 }
  ];

  if(teacherChart) teacherChart.destroy();

  teacherChart = new Chart(ctx, {
    type:'bar',
    data:{
      labels:data.map(d=>d.label),
      datasets:[{ label:'Skill Gap (%)', data:data.map(d=>d.gap), backgroundColor:'#1dbea0' }]
    },
    options:{ responsive:true, scales:{ y:{ beginAtZero:true, max:100 } } }
  });
}

function exportReport(){
  calculateResult();
  const user = JSON.parse(localStorage.getItem('futureReadyUser') || '{}');
  const gaps = getGaps();
  const nl = '\n';

  const report = [
    'DIGITECH FutureReady AI Report', '',
    'ชื่อผู้ใช้: ' + (user.name || 'Demo User'),
    'Email: ' + (user.email || '-'),
    'อาชีพเป้าหมาย: ' + (byId('targetCareer')?.value || user.career || '-'),
    'AI Readiness Score: ' + average() + '%', '',
    'Skill Gap ที่ควรพัฒนา:',
    gaps.slice(0,3).map((g,i) => (i+1) + '. ' + g.label + ' ขาด ' + g.gap + '%').join(nl), '',
    'คอร์สเสียค่าใช้จ่ายที่แนะนำ:',
    courses.filter(c => weakSkillKeys().includes(c.skill)).map((c,i) => (i+1) + '. ' + c.title + ' - ' + baht(c.price) + ' บาท').join(nl), '',
    'แนวคิดระบบ: เขาได้งาน เราได้เงิน ผ่านการประเมินทักษะ แนะนำคอร์ส ติวเตอร์ และงาน'
  ].join(nl);

  const blob = new Blob([report], { type:'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'DIGITECH_FutureReady_AI_Report.txt';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
