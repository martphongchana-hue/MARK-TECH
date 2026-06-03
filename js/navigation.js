const pageFiles = {
  home: 'home.html',
  register: 'register.html',
  curriculum: 'curriculum.html',
  assessment: 'assessment.html',
  dashboard: 'dashboard.html',
  career: 'career.html',
  learning: 'learning.html',
  courses: 'courses.html',
  tutors: 'tutors.html',
  jobs: 'jobs.html',
  checkout: 'checkout.html',
  teacher: 'teacher.html',
  premium: 'premium.html'
};

function byId(id){
  return document.getElementById(id);
}

function escapeHTML(value){
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function baht(n){
  return Number(n).toLocaleString('th-TH');
}

function setActiveNav(page){
  document.querySelectorAll('nav button').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === page);
  });
}

async function showPage(page){
  if(page === 'assessment' && !isLogin()){
    alert('กรุณาสมัครสมาชิก / Login ก่อนทำแบบทดสอบ');
    page = 'register';
  }

  const file = pageFiles[page] || pageFiles.home;
  const app = byId('app');

  try{
    const response = await fetch(`pages/${file}`);
    if(!response.ok) throw new Error('Page not found: ' + file);
    app.className = 'page';
    if(page === 'home') app.classList.add('home-page');
    app.id = 'app';
    app.innerHTML = await response.text();
  }catch(e){
    app.innerHTML = `<div class="white-card"><h2>โหลดหน้าไม่สำเร็จ</h2><p>${escapeHTML(e.message)}</p></div>`;
  }

  setActiveNav(page);
  window.scrollTo({ top:0, behavior:'smooth' });
  afterPageLoad(page);
}

function go(page){
  showPage(page);
}

function afterPageLoad(page){
  loadSavedData();

  if(page === 'assessment') renderQuiz();
  if(page === 'dashboard'){
    loadUserInfo();
    renderDashboard();
    renderCharts();
  }
  if(page === 'career') renderCareer();
  if(page === 'learning') renderLearning();
  if(page === 'courses') renderCourses();
  if(page === 'tutors') renderTutors();
  if(page === 'jobs') renderJobs();
  if(page === 'checkout') renderCart();
  if(page === 'teacher') renderTeacherChart();
  if(page === 'premium') updatePremiumStatus();

  wirePageEvents(page);
}

function wireNavigation(){
  document.querySelectorAll('[data-page]').forEach(btn => {
    btn.addEventListener('click', () => showPage(btn.dataset.page));
  });

  document.body.addEventListener('click', event => {
    const goBtn = event.target.closest('[data-go]');
    if(goBtn) go(goBtn.dataset.go);

    const courseBtn = event.target.closest('[data-add-course]');
    if(courseBtn) addToCart('course', courseBtn.dataset.addCourse);

    const tutorBtn = event.target.closest('[data-add-tutor]');
    if(tutorBtn) addToCart('tutor', tutorBtn.dataset.addTutor);

    const removeBtn = event.target.closest('[data-remove-cart]');
    if(removeBtn){
      cart.splice(Number(removeBtn.dataset.removeCart), 1);
      saveCart();
      renderCart();
    }

    const option = event.target.closest('[data-skill]');
    if(option){
      setAnswer(option.dataset.skill, Number(option.dataset.score));
    }
  });
}

function wireMobileMenu(){
  const menuToggle = byId('menuToggle');
  const nav = document.querySelector('nav');

  if(menuToggle){
    menuToggle.addEventListener('click', () => nav.classList.toggle('show'));
  }

  document.querySelectorAll('nav button').forEach(button => {
    button.addEventListener('click', () => nav.classList.remove('show'));
  });

  document.addEventListener('click', e => {
    if(nav && menuToggle && !nav.contains(e.target) && !menuToggle.contains(e.target)){
      nav.classList.remove('show');
    }
  });
}
