# MoneyFlow

MoneyFlow เป็นแอปบันทึกรายรับรายจ่ายส่วนตัวแบบ static/offline-first สำหรับอัปขึ้น GitHub Pages ได้ทันที ไม่ต้องใช้ npm, build step, server backend หรือ API key

## ไฟล์ที่ GitHub Pages ใช้

- `index.html`
- `app.js`
- `styles.css`
- `manifest.webmanifest`
- `icon.svg`
- `sw.js`
- `.nojekyll`

## อัปขึ้น GitHub Pages

1. สร้าง repository ใหม่บน GitHub เช่น `moneyflow`
2. อัปไฟล์ทั้งหมดในโฟลเดอร์นี้ขึ้น repository
3. ไปที่ `Settings` > `Pages`
4. ในหัวข้อ `Build and deployment` เลือก:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/ (root)`
5. กด `Save`

หลัง deploy เสร็จ ลิงก์จะมีรูปแบบประมาณนี้:

```text
https://YOUR_USERNAME.github.io/moneyflow/
```

## ใช้งานบนเครื่องอื่นหรือมือถือ

เปิดลิงก์ GitHub Pages จาก browser ได้เลย หลังเปิดครั้งแรก service worker จะ cache ไฟล์แอปไว้สำหรับเปิดซ้ำบน browser เดิม แม้ไม่มีอินเทอร์เน็ต

บนมือถือสามารถใช้เมนู browser เลือก Add to Home Screen / ติดตั้งแอป เพื่อใช้งานเหมือน PWA

## ใช้งานในเครื่องก่อนอัป

ดับเบิลคลิก `index.html` เพื่อทดลองใช้งานแบบพื้นฐาน

ถ้าต้องการทดสอบ service worker/PWA ในเครื่อง ให้รัน:

```powershell
powershell -ExecutionPolicy Bypass -File .\start-moneyflow.ps1
```

แล้วเปิด `http://localhost:3000`

## หมายเหตุ

- ข้อมูลเก็บใน LocalStorage ของ browser แต่ละเครื่อง
- การล้างข้อมูล browser อาจทำให้ข้อมูลหาย
- ควร export CSV เป็นระยะ
