function buyPremium(plan){
  localStorage.setItem('premiumPlan', plan);
  updatePremiumStatus();
  alert('สมัคร ' + plan + ' สำเร็จ');
}

function cancelPremium(){
  if(confirm('ต้องการยกเลิกสมาชิก Premium ใช่หรือไม่?')){
    localStorage.removeItem('premiumPlan');

    const badge = byId('premiumBadge');
    const cancelBtn = byId('cancelPremiumBtn');
    const btn99 = byId('premiumBtn99');
    const btn389 = byId('premiumBtn389');

    if(badge) badge.style.display = 'none';
    if(cancelBtn) cancelBtn.style.display = 'none';

    if(btn99){
      btn99.textContent = 'สมัคร Premium';
      btn99.disabled = false;
    }

    if(btn389){
      btn389.textContent = 'สมัคร Pro';
      btn389.disabled = false;
    }

    alert('ยกเลิกสมาชิกเรียบร้อย');
  }
}

function updatePremiumStatus(){
  const plan = localStorage.getItem('premiumPlan');

  const badge = byId('premiumBadge');
  const cancelBtn = byId('cancelPremiumBtn');
  const btn99 = byId('premiumBtn99');
  const btn389 = byId('premiumBtn389');

  if(plan){
    if(badge){
      badge.style.display = 'inline-block';
      badge.textContent = '👑 ' + plan;
    }

    if(cancelBtn){
      cancelBtn.style.display = 'inline-block';
    }

    if(plan === 'Premium 99' && btn99){
      btn99.textContent = '✓ สมาชิกแล้ว';
      btn99.disabled = true;
    }

    if(plan === 'Premium Pro 389' && btn389){
      btn389.textContent = '✓ สมาชิกแล้ว';
      btn389.disabled = true;
    }
  }else{
    if(badge) badge.style.display = 'none';
    if(cancelBtn) cancelBtn.style.display = 'none';

    if(btn99){
      btn99.textContent = 'สมัคร Premium';
      btn99.disabled = false;
    }

    if(btn389){
      btn389.textContent = 'สมัคร Pro';
      btn389.disabled = false;
    }
  }
}
