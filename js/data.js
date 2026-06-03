const skills = [
  { key: 'ai', group: 'AI Skills', label: 'AI Tools', market: 90, q: 'คุณสามารถใช้ AI Tools ในระดับใด' },
  { key: 'prompt', group: 'AI Skills', label: 'Prompt Engineering', market: 88, q: 'คุณเขียน Prompt เพื่อช่วยวิเคราะห์หรือสร้างงานได้แค่ไหน' },
  { key: 'data', group: 'Digital Skills', label: 'Data Skills', market: 82, q: 'คุณวิเคราะห์ข้อมูลหรือทำ Dashboard ได้หรือไม่' },
  { key: 'sql', group: 'Digital Skills', label: 'SQL', market: 75, q: 'คุณใช้ SQL หรือจัดการข้อมูลได้ระดับใด' },
  { key: 'human', group: 'Human Skills', label: 'Communication', market: 85, q: 'คุณสื่อสาร ทำงานเป็นทีม และแก้ปัญหาได้ดีแค่ไหน' },
  { key: 'career', group: 'Career Skills', label: 'Portfolio', market: 78, q: 'คุณมี Portfolio หรือผลงานที่ใช้สมัครงานได้หรือไม่' }
];

const customOptions = {
  ai: [
    { text: 'ไม่เคยใช้ AI มาก่อน', score: 25 },
    { text: 'ใช้ ChatGPT ถามคำถามทั่วไป', score: 45 },
    { text: 'ใช้ AI ช่วยเรียนหรือทำงาน', score: 70 },
    { text: 'ใช้ AI สร้าง Workflow และ Automation', score: 90 }
  ],
  prompt: [
    { text: 'ไม่เคยเขียน Prompt', score: 25 },
    { text: 'ใช้ Prompt สั้น ๆ ทั่วไป', score: 45 },
    { text: 'ปรับแต่ง Prompt เพื่อให้ได้ผลลัพธ์ดีขึ้น', score: 70 },
    { text: 'ออกแบบ Prompt ขั้นสูงและ Chain Prompt ได้', score: 90 }
  ],
  data: [
    { text: 'ไม่เคยวิเคราะห์ข้อมูล', score: 25 },
    { text: 'ใช้ Excel พื้นฐาน', score: 45 },
    { text: 'ใช้ Pivot Table และ Dashboard', score: 70 },
    { text: 'วิเคราะห์ข้อมูลเชิงลึกและนำเสนอ Insight ได้', score: 90 }
  ],
  sql: [
    { text: 'ไม่เคยใช้ SQL', score: 25 },
    { text: 'เขียน SELECT พื้นฐานได้', score: 45 },
    { text: 'JOIN และ Aggregate ได้', score: 70 },
    { text: 'ออกแบบฐานข้อมูลและ Query ซับซ้อนได้', score: 90 }
  ],
  human: [
    { text: 'ยังไม่มั่นใจในการสื่อสาร', score: 25 },
    { text: 'สื่อสารงานพื้นฐานได้', score: 45 },
    { text: 'นำเสนอและทำงานเป็นทีมได้ดี', score: 70 },
    { text: 'เป็นผู้นำทีมและแก้ปัญหาความขัดแย้งได้', score: 90 }
  ],
  career: [
    { text: 'ไม่มี Portfolio', score: 25 },
    { text: 'มีผลงานแต่ยังไม่จัดเป็น Portfolio', score: 45 },
    { text: 'มี Portfolio พร้อมสมัครงาน', score: 70 },
    { text: 'มี Portfolio พร้อม Case Study และ Project จริง', score: 90 }
  ]
};

const modules = [
  ['AI Basics', 'Beginner', 'เข้าใจ AI, Generative AI และข้อจำกัดของเครื่องมือ', '1 สัปดาห์'],
  ['Prompt Engineering', 'Beginner', 'เขียน Prompt เพื่อสรุป วิเคราะห์ วางแผน และสร้างคอนเทนต์', '2 สัปดาห์'],
  ['Data Fundamentals', 'Beginner', 'พื้นฐานข้อมูล Excel, Dashboard และ Data Visualization', '2 สัปดาห์'],
  ['SQL for Work', 'Intermediate', 'ค้นหา จัดการ และสรุปข้อมูลด้วย SQL', '3 สัปดาห์'],
  ['Python + Power BI', 'Intermediate', 'ใช้ Python และ Power BI เพื่อวิเคราะห์ข้อมูล', '4 สัปดาห์'],
  ['UX + AI Project', 'Intermediate', 'ทำ Project จริง เพื่อสร้าง Portfolio สมัครงาน', '4 สัปดาห์']
];

const courses = [
  { id: 'c1', skill: 'prompt', title: 'Prompt Engineering for Work', level: 'Beginner', hours: 10, price: 990, desc: 'เรียนการเขียน Prompt ใช้ AI สรุป วิเคราะห์ วางแผน และสร้าง Workflow' },
  { id: 'c2', skill: 'sql', title: 'SQL Fundamentals for Data Career', level: 'Beginner', hours: 15, price: 1490, desc: 'พื้นฐาน SQL สำหรับ Data Analyst พร้อม Workshop จริง' },
  { id: 'c3', skill: 'data', title: 'Data Visualization with Power BI', level: 'Intermediate', hours: 12, price: 1290, desc: 'สร้าง Dashboard วิเคราะห์ข้อมูล และนำเสนอ Insight' },
  { id: 'c4', skill: 'ai', title: 'AI Literacy Essentials', level: 'Beginner', hours: 8, price: 790, desc: 'เข้าใจ AI, Generative AI, ข้อจำกัด และการใช้งานอย่างปลอดภัย' },
  { id: 'c5', skill: 'career', title: 'Portfolio for Digital Career', level: 'Beginner', hours: 6, price: 690, desc: 'สร้าง Portfolio และ Case Study เพื่อสมัครงานสายดิจิทัล' },
  { id: 'c6', skill: 'human', title: 'Communication & Problem Solving', level: 'Beginner', hours: 8, price: 590, desc: 'พัฒนาการสื่อสาร การทำงานเป็นทีม และการแก้ปัญหา' },
  { id:'c7', skill:'ai', title:'Generative AI for Productivity', level:'Intermediate', hours:12, price:1290, desc:'ใช้ ChatGPT และ AI Tools เพิ่มประสิทธิภาพการทำงาน' },
  { id:'c8', skill:'ai', title:'AI Content Creation & Automation', level:'Intermediate', hours:14, price:1490, desc:'สร้างคอนเทนต์และระบบอัตโนมัติด้วย AI' },
  { id:'c9', skill:'data', title:'Excel for Data Analysis', level:'Beginner', hours:10, price:890, desc:'วิเคราะห์ข้อมูลด้วย Excel และ Pivot Table' },
  { id:'c10', skill:'data', title:'Python for Data Analytics', level:'Intermediate', hours:20, price:1990, desc:'วิเคราะห์ข้อมูลด้วย Python และ Pandas' },
  { id:'c11', skill:'human', title:'UX Research Fundamentals', level:'Beginner', hours:8, price:990, desc:'พื้นฐานการวิจัยผู้ใช้งานและการเก็บข้อมูล UX' },
  { id:'c12', skill:'human', title:'UI Design with Figma', level:'Beginner', hours:12, price:1190, desc:'ออกแบบ UI และ Prototype ด้วย Figma' },
  { id:'c13', skill:'career', title:'Resume & LinkedIn Optimization', level:'Beginner', hours:6, price:790, desc:'ปรับ Resume และ LinkedIn ให้โดดเด่น' },
  { id:'c14', skill:'career', title:'Interview Preparation with AI', level:'Beginner', hours:8, price:890, desc:'ฝึกสัมภาษณ์งานด้วย AI Coach' },
  { id:'c15', skill:'career', title:'Freelance & Personal Branding', level:'Intermediate', hours:10, price:990, desc:'สร้างแบรนด์ส่วนตัวและหารายได้ออนไลน์' },
  { id:'c16', skill:'sql', title:'Advanced SQL & Database Design', level:'Advanced', hours:18, price:1790, desc:'ออกแบบฐานข้อมูลและเขียน SQL ระดับมืออาชีพ' }
];

const tutors = [
  { id: 't1', skill: 'sql', name: 'อาจารย์ธนา', topic: 'SQL / Data Analytics', rating: 4.9, price: 350, desc: 'สอน SQL ตั้งแต่พื้นฐานถึงทำโจทย์สมัครงาน' },
  { id: 't2', skill: 'prompt', name: 'อาจารย์กิตติ', topic: 'AI / Prompt Engineering', rating: 5.0, price: 500, desc: 'สอนใช้ AI ทำงานจริงและสร้าง Workflow' },
  { id: 't3', skill: 'data', name: 'พี่เมย์', topic: 'Power BI / Dashboard', rating: 4.8, price: 400, desc: 'ติวทำ Dashboard และ Data Visualization' },
  { id: 't4', skill: 'career', name: 'พี่บอส', topic: 'Portfolio / Resume', rating: 4.7, price: 300, desc: 'ช่วยตรวจ Portfolio และเตรียมสัมภาษณ์งาน' },
  { id: 't5', skill: 'human', name: 'อาจารย์ศิริพร', topic: 'UX Research', rating: 4.9, price: 450, desc: 'สอน User Research, Interview และ UX Process' },
  { id: 't6', skill: 'human', name: 'พี่มิน', topic: 'UI Design with Figma', rating: 4.8, price: 400, desc: 'สอนออกแบบ UI, Design System และ Prototype' },
  { id: 't7', skill: 'data', name: 'อาจารย์ณัฐ', topic: 'Python for Data Analytics', rating: 5.0, price: 550, desc: 'สอน Python, Pandas และ Data Analysis' },
  { id: 't8', skill: 'career', name: 'พี่เจมส์', topic: 'AI Career Coach', rating: 4.9, price: 600, desc: 'ให้คำปรึกษา Career Path, Resume และ Interview' }
];

const jobs = [
  { title: 'Junior Data Analyst', company: 'SCB TechX', match: 86, salary: '25,000 - 40,000', skill: 'SQL, Power BI, Data Analytics' },
  { title: 'AI Content Creator', company: 'Wisesight', match: 92, salary: '20,000 - 35,000', skill: 'Prompt Engineering, Content Strategy' },
  { title: 'UX/UI Designer', company: 'LINE MAN Wongnai', match: 80, salary: '25,000 - 45,000', skill: 'Figma, UX Research' },
  { title: 'Digital Marketing Executive', company: 'Tellscore', match: 78, salary: '22,000 - 40,000', skill: 'SEO, Analytics, AI Tools' }
];

let answers = { ai: 45, prompt: 25, data: 45, sql: 25, human: 70, career: 45 };
let cart = [];
let radarChart = null;
let teacherChart = null;
