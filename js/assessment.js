function average(){
  const values = Object.values(answers);
  return Math.round(values.reduce((a,b)=>a+b,0) / values.length);
}

function getGaps(){
  return skills
    .map(s => Object.assign({}, s, { gap: Math.max(s.market - answers[s.key], 0) }))
    .sort((a,b)=>b.gap-a.gap);
}

function weakSkillKeys(){
  return getGaps().filter(g => g.gap >= 20).map(g => g.key);
}

function renderQuiz(){
  const quiz = byId('quiz');
  if(!quiz) return;

  quiz.innerHTML = skills.map(s => {
    const opts = customOptions[s.key].map(o => {
      const selected = answers[s.key] === o.score ? 'selected' : '';
      return `
        <button type="button"
                class="option ${selected}"
                data-skill="${s.key}"
                data-score="${o.score}">
          ${o.text}
        </button>
      `;
    }).join('');

    return `
      <div class="white-card">
        <p><b style="color:#1dbea0">${s.group}</b></p>
        <h2>${s.q}</h2>
        ${opts}
      </div>
    `;
  }).join('');
}

function setAnswer(key, score){
  if(!Object.prototype.hasOwnProperty.call(answers, key)) return;
  answers[key] = Number(score);
  renderQuiz();
  calculateResult();
}

function calculateResult(){
  const avg = average();

  if(byId('homeScore')) byId('homeScore').textContent = avg + '%';
  if(byId('dashScore')) byId('dashScore').textContent = avg + '%';
  if(byId('homeBar')) byId('homeBar').style.width = avg + '%';

  renderDashboard();
  renderCareer();
  renderLearning();
}

function saveAssessment(){
  localStorage.setItem('futureReadyAnswers', JSON.stringify(answers));
  localStorage.setItem('futureReadyScore', String(average()));
}

function resetAssessment(){
  answers = { ai:45, prompt:25, data:45, sql:25, human:70, career:45 };
  localStorage.removeItem('futureReadyAnswers');
  localStorage.removeItem('futureReadyScore');
  renderQuiz();
  calculateResult();
  alert('รีเซ็ตคำตอบเรียบร้อย');
}
