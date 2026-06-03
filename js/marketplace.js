function renderCourses(){
  const courseBanner = byId('courseBanner');
  const courseList = byId('courseList');
  if(!courseList) return;

  if(courseBanner){
    courseBanner.innerHTML = `
      <h2>คอร์สที่ระบบแนะนำจาก Skill Gap</h2>
      <p>ระบบเลือกคอร์สตามทักษะที่คุณยังขาด หากสมัครเรียน แพลตฟอร์มจะมีรายได้จากค่าคอร์สหรือค่าคอมมิชชัน</p>
    `;
  }

  courseList.innerHTML = courses.map(c => `
    <div class="white-card">
      <span class="badge">${c.level}</span>
      <h2>${escapeHTML(c.title)}</h2>
      <p>${escapeHTML(c.desc)}</p>
      <p>⏱ ${c.hours} ชั่วโมง</p>
      <p class="price">${baht(c.price)} บาท</p>
      <button class="btn" data-add-course="${c.id}">สมัครเรียน</button>
    </div>
  `).join('');
}

function renderTutors(){
  const tutorList = byId('tutorList');
  if(!tutorList) return;

  tutorList.innerHTML = tutors.map(t => `
    <div class="white-card">
      <span class="badge">⭐ ${t.rating}/5</span>
      <h2>${escapeHTML(t.name)}</h2>
      <p><b>${escapeHTML(t.topic)}</b></p>
      <p>${escapeHTML(t.desc)}</p>
      <p class="price">${baht(t.price)} บาท/ชั่วโมง</p>
      <button class="btn" data-add-tutor="${t.id}">จองติว 1 ชั่วโมง</button>
    </div>
  `).join('');
}

function renderJobs(){
  const jobList = byId('jobList');
  if(!jobList) return;

  jobList.innerHTML = jobs.map(j => `
    <div class="white-card">
      <span class="badge">Match ${j.match}%</span>
      <h2>${escapeHTML(j.title)}</h2>
      <p><b>บริษัท:</b> ${escapeHTML(j.company)}</p>
      <p><b>เงินเดือน:</b> ${escapeHTML(j.salary)} บาท</p>
      <p><b>ทักษะ:</b> ${escapeHTML(j.skill)}</p>
      <button class="btn">ดูตำแหน่งงาน</button>
    </div>
  `).join('');
}

function addToCart(type, id){
  let item;

  if(type === 'course'){
    const c = courses.find(x => x.id === id);
    if(!c) return;
    item = { type:'คอร์ส', id:c.id, name:c.title, price:c.price };
  }else{
    const t = tutors.find(x => x.id === id);
    if(!t) return;
    item = { type:'ติวเตอร์', id:t.id, name:t.name + ' - ' + t.topic + ' 1 ชั่วโมง', price:t.price };
  }

  cart.push(item);
  saveCart();
  alert('เพิ่มลงตะกร้าแล้ว: ' + item.name);
  renderCart();
}

function saveCart(){
  localStorage.setItem('futureReadyCart', JSON.stringify(cart));
}

function loadCart(){
  try{
    cart = JSON.parse(localStorage.getItem('futureReadyCart') || '[]');
  }catch(e){
    cart = [];
  }
}

function renderCart(){
  const cartList = byId('cartList');
  if(!cartList) return;

  if(!cart.length){
    cartList.innerHTML = '<p>ยังไม่มีรายการในตะกร้า</p>';
  }else{
    cartList.innerHTML = cart.map((item,index) => `
      <div class="cart-item">
        <div>
          <b>${escapeHTML(item.type)}</b>
          <p>${escapeHTML(item.name)}</p>
        </div>
        <div>
          <b>${baht(item.price)} บาท</b><br>
          <button class="btn danger" data-remove-cart="${index}">ลบ</button>
        </div>
      </div>
    `).join('');
  }

  const total = cart.reduce((sum,item) => sum + item.price, 0);
  if(byId('cartTotal')) byId('cartTotal').textContent = baht(total);
  if(byId('teacherRevenue')) byId('teacherRevenue').textContent = baht(total) + ' บาท';
}

function payMockup(){
  if(!cart.length){
    alert('ยังไม่มีสินค้าในตะกร้า');
    return;
  }

  const total = cart.reduce((sum,item) => sum + item.price, 0);
  alert('ชำระเงินจำลองสำเร็จ รวม ' + baht(total) + ' บาท');

  localStorage.setItem('futureReadyLastPayment', JSON.stringify({
    total,
    cart,
    paidAt: new Date().toLocaleString('th-TH')
  }));
}
