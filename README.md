# DIGITECH FutureReady AI (Split Version)

โครงสร้างนี้แยกจากไฟล์ HTML เดิมเป็นหลายไฟล์เพื่อให้แก้ง่ายและทำงานร่วมกันบน GitHub ได้สะดวก

## วิธีใช้
1. คัดลอก assets เดิมของคุณมาใส่ในโฟลเดอร์ `assets/`
   - `assets/logo_menu.png`
   - `assets/icon-192.png`
   - `assets/icon-512.png`
   - ฟอนต์ SUT ใส่ใน `assets/fonts/`
2. เปิดผ่าน GitHub Pages หรือ Live Server
3. ถ้าเปิดด้วย `file://` หน้า pages อาจโหลดไม่ได้ เพราะใช้ `fetch()`

## จุดสำคัญ
- หน้าแรกจะเปิดที่ Register/Login ก่อน ถ้ายังไม่มีข้อมูลผู้ใช้ใน localStorage
- สมัคร/Login แล้วจะไปหน้า Home
- Assessment ถูกล็อกไว้ ถ้ายังไม่ Login
- โลโก้กดกลับ Home ได้
