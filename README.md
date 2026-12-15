# SecureStart Website

เว็บไซต์หน้าเดียวของ SecureStart (HTML ล้วน ไม่ใช้คุกกี้ ไม่โหลดสคริปต์ภายนอก)

## ไฟล์
- `index.html` หน้าแรก
- `privacy.html` นโยบายความเป็นส่วนตัว
- `logo.png`, `favicon.png` โลโก้

## ก่อนขึ้นเว็บ
เปิด `index.html` แล้วแก้ 2 บรรทัดในส่วน `ตั้งค่า` ท้ายไฟล์
- `FASTWORK` ลิงก์หน้าโปรไฟล์ Fastwork
- `EMAIL` อีเมลติดต่อ (เว้นว่างได้)

ราคาและรายละเอียดบริการแก้ได้ในตัวแปร `groups` ส่วนเดียวกัน

## ขึ้นเว็บด้วย GitHub Pages
1. สร้างบัญชี github.com
2. สร้าง Repository ใหม่ แบบ Public ชื่อ `securestart` (หรือ `<ชื่อผู้ใช้>.github.io` ถ้าอยากได้ลิงก์สั้น)
3. Add file > Upload files > ลากไฟล์ทั้งหมดในโฟลเดอร์นี้ขึ้นไป > Commit changes
4. Settings > Pages > Source: Deploy from a branch > Branch: `main` / `(root)` > Save
5. รอ 1–2 นาที เว็บจะอยู่ที่ `https://<ชื่อผู้ใช้>.github.io/securestart/`

## ใช้โดเมนของตัวเอง (ทำทีหลังได้)
Settings > Pages > Custom domain ใส่โดเมน แล้วตั้งค่า DNS ตามที่ GitHub แนะนำ และติ๊ก Enforce HTTPS

## แก้ไขครั้งต่อไป
เปิดไฟล์ใน GitHub > ไอคอนดินสอ (Edit) > แก้ > Commit changes เว็บจะอัปเดตเองภายในไม่กี่นาที
