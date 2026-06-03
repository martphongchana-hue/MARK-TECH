function isLogin(){
  return localStorage.getItem('futureReadyUser') !== null;
}

function registerUser(){
  const user = {
    name: byId('regName').value || 'Demo User',
    email: byId('regEmail').value || 'demo@email.com',
    career: byId('targetCareer').value,
    createdAt: new Date().toLocaleString('th-TH')
  };

  localStorage.setItem('futureReadyUser', JSON.stringify(user));
  loadUserInfo();

  byId('mainMenu')?.classList.remove('hide-before-login');

  if(byId('loginStatus')){
    byId('loginStatus').textContent = 'บันทึกบัญชีเรียบร้อย : ' + user.name;
  }

  alert('สมัคร / Login สำเร็จ');
  go('home');
}

function saveProfile(){
  const old = JSON.parse(localStorage.getItem('futureReadyUser') || '{}');
  const user = Object.assign({}, old, {
    career: byId('targetCareer')?.value || old.career || 'Data Analyst',
    updatedAt: new Date().toLocaleString('th-TH')
  });
  localStorage.setItem('futureReadyUser', JSON.stringify(user));
}

function loadSavedData(){
  try{
    const savedAnswers = localStorage.getItem('futureReadyAnswers');
    if(savedAnswers) answers = Object.assign({}, answers, JSON.parse(savedAnswers));

    const user = JSON.parse(localStorage.getItem('futureReadyUser') || '{}');
    if(user.name){
      if(byId('regName')) byId('regName').value = user.name || '';
      if(byId('regEmail')) byId('regEmail').value = user.email || '';
      if(user.career && byId('targetCareer')) byId('targetCareer').value = user.career;
      if(byId('loginStatus')) byId('loginStatus').textContent = 'กำลังใช้งานบัญชี: ' + user.name;
    }
  }catch(e){
    console.warn(e);
  }
}

function loadUserInfo(){
  const user = JSON.parse(localStorage.getItem('futureReadyUser') || 'null');

  if(user && byId('userInfo')){
    byId('userInfo').innerHTML = `
      <b>ชื่อ:</b> ${escapeHTML(user.name || '-')}<br>
      <b>อีเมล:</b> ${escapeHTML(user.email || '-')}<br>
      <b>อาชีพเป้าหมาย:</b> ${escapeHTML(user.career || '-')}
    `;
  }
}

function logoutUser(){
  localStorage.removeItem('futureReadyUser');
  byId('mainMenu')?.classList.add('hide-before-login');
  go('register');
}
