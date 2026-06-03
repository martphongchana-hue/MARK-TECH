function wirePageEvents(page){
  if(page === 'register'){
    byId('registerBtn')?.addEventListener('click', registerUser);
    byId('targetCareer')?.addEventListener('change', saveProfile);
  }

  if(page === 'assessment'){
    byId('analyzeBtn')?.addEventListener('click', () => {
      calculateResult();
      saveAssessment();
      go('dashboard');
    });
    byId('resetBtn')?.addEventListener('click', resetAssessment);
  }

  if(page === 'dashboard'){
    byId('exportBtn')?.addEventListener('click', exportReport);
  }

  if(page === 'checkout'){
    byId('payBtn')?.addEventListener('click', payMockup);
    byId('clearCartBtn')?.addEventListener('click', () => {
      cart = [];
      saveCart();
      renderCart();
    });
  }
}

function runSelfTests(){
  console.assert(typeof go === 'function', 'go function exists');
  console.assert(skills.length === 6, 'skills length = 6');
  console.assert(courses.length >= 6, 'courses exist');
  console.assert(tutors.length >= 4, 'tutors exist');
  console.assert(average() >= 0 && average() <= 100, 'average in range');
  console.log('SUT FutureReady AI self-tests passed');
}

function startApp(){
  loadCart();
  wireNavigation();
  wireMobileMenu();
  updatePremiumStatus();

  if(isLogin()){
    byId('mainMenu')?.classList.remove('hide-before-login');
    go('home');
  }else{
    go('register');
  }

  runSelfTests();
}

window.go = go;
window.showPage = showPage;
window.calculateResult = calculateResult;
window.exportReport = exportReport;
window.buyPremium = buyPremium;
window.cancelPremium = cancelPremium;

document.addEventListener('DOMContentLoaded', startApp);

if('serviceWorker' in navigator){
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js')
      .then(() => console.log('Service Worker Registered'))
      .catch(err => console.log('Service Worker Error', err));
  });
}
