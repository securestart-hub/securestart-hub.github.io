# SecureStart website (GitHub Pages + Jekyll)

เว็บไซต์ https://securestart-hub.github.io

## โครงสร้าง

| ไฟล์ / โฟลเดอร์ | ใช้ทำอะไร |
|---|---|
| `_config.yml` | ตั้งค่าเว็บ และ **ลิงก์ Fastwork (`fastwork_url`)** แก้ที่นี่ที่เดียว |
| `index.html` | หน้าแรก |
| `privacy.html` | นโยบายความเป็นส่วนตัว |
| `blog/index.html` | หน้ารวมบทความ |
| `_posts/` | บทความ 1 ไฟล์ต่อ 1 เรื่อง ชื่อไฟล์ `ปปปป-ดด-วว-ชื่อภาษาอังกฤษ.md` |
| `_layouts/` | แม่แบบหน้าบทความ |
| `assets/css/site.css` | สีและหน้าตาทั้งหมด (สีแบรนด์อยู่บรรทัด `:root`) |
| `assets/js/site.js` | สคริปต์ปุ่ม Fastwork และคลิป Shorts |
| `assets/fonts/` | ฟอนต์ Anuphan (สัญญาอนุญาต OFL-1.1 ใช้เชิงพาณิชย์ได้) |
| `assets/img/` | โลโก้ ภาพประกอบ และรูปปกคลิป |
| `assets/data/shorts.json` | รายการคลิปล่าสุด (ระบบอัปเดตเอง ไม่ต้องแก้) |
| `scripts/update_shorts.py` + `.github/workflows/update-shorts.yml` | ดึงคลิปใหม่จาก YouTube ทุกวัน |

## ขึ้นเว็บครั้งแรก (ทำบนคอมพิวเตอร์)

1. เปิด repo `securestart-hub.github.io` > ลบไฟล์เดิม `index.html`, `privacy.html`, `logo.png`, `favicon.png` และโฟลเดอร์ `_layouts`, `blog` ออกก่อน (บทความใน `_posts` ไม่ต้องลบ)
2. **Add file > Upload files** แล้วลากทุกอย่างในโฟลเดอร์นี้ **ยกเว้น `.github`** ไปวาง > Commit
3. ไฟล์ workflow: **Add file > Create new file** พิมพ์ชื่อ `.github/workflows/update-shorts.yml` แล้ววางเนื้อหาจากไฟล์ในโฟลเดอร์ `.github/workflows/` > Commit
   (ทำแบบนี้เพราะ Mac/Windows มักซ่อนโฟลเดอร์ที่ขึ้นต้นด้วยจุด ทำให้อัปโหลดไม่ไป)
4. `_config.yml` ใส่ลิงก์ Fastwork ไว้แล้ว ถ้าอยากให้คนส่งคำขอใช้สิทธิ์ PDPA ทางอีเมลได้ ใส่อีเมลที่ `contact_email:`
5. ดึงคลิปครั้งแรก: แท็บ **Actions** > เลือก **Update YouTube Shorts** > **Run workflow**
   รอประมาณ 1 นาที จะมี commit "Update YouTube Shorts list" แล้วเว็บอัปเดตเองใน 1–2 นาที
   ถ้าขึ้น error เรื่องสิทธิ์: **Settings > Actions > General > Workflow permissions** เลือก **Read and write permissions** > Save แล้วกด Run อีกครั้ง

หลังจากนี้ ระบบจะเช็กช่อง YouTube ทุกวันตอน 06:17 น. คลิปใหม่จะขึ้นเว็บเอง (แสดง 8 คลิปล่าสุด)

## ใส่รูปของคุณเอง

| ไฟล์ที่วางทับ | ขนาดแนะนำ | ใช้ที่ไหน |
|---|---|---|
| `assets/img/hero-cyber.jpg` | 1600 × 1000 px โล่อยู่ฝั่งขวา | ภาพหัวเว็บ |
| `assets/img/og.jpg` | 1200 × 630 px | ภาพตอนแชร์ลิงก์ลง LINE / Facebook |
| `assets/img/blog/*.jpg` | 1600 × 900 px | รูปปกบทความ |

รูปทุกไฟล์ต้องอยู่ในเว็บนี้เอง ห้ามลิงก์รูปจากเว็บอื่น (CSP จะบล็อก)

## เขียนบทความใหม่

สร้างไฟล์ใน `_posts/` เช่น `2027-01-05-line-oa-hijack.md` (ดูตัวอย่างจริงได้จากบทความแรก)

```markdown
---
layout: post
title: "หัวข้อบทความ"
description: "สรุป 1–2 ประโยค ขึ้นใต้หัวข้อ ใน Google และการ์ดหน้ารวม"
category: รู้ทันมิจฉาชีพ
image: /assets/img/blog/ชื่อรูป.jpg        # รูปปก 1600x900
youtube: "รหัสคลิป 11 ตัว"                  # ไม่มีคลิปให้ใส่ ""
tldr:
  - ประเด็นสำคัญข้อ 1
  - ประเด็นสำคัญข้อ 2
---
```

รหัสคลิปดูจากลิงก์ เช่น `youtube.com/shorts/AbC123xyz_0` รหัสคือ `AbC123xyz_0`
หน้าบทความจะทำให้เองอัตโนมัติ: รูปปก เวลาอ่าน สารบัญ แถบอ่านถึงไหน ปุ่มแชร์ คลิปล่าสุด และบทความก่อน/ถัดไป

### ลูกเล่นที่ใส่ในเนื้อหาได้ (ก๊อปไปวางได้เลย)

กล่องเตือน 3 สี (`tip` ฟ้า, `warn` เหลือง, `danger` แดง) วาง `{: ...}` บรรทัดถัดไปติดกัน

```markdown
> ข้อความในกล่อง
{: .callout .tip}
```

ขั้นตอนเป็นการ์ดมีเลขกำกับ

```markdown
1. **ขั้นแรก** รายละเอียด
2. **ขั้นสอง** รายละเอียด
{: .steps-list}
```

รูปมีคำบรรยาย / คลิปกลางบทความ

```liquid
{% include figure.html src="/assets/img/blog/รูป.jpg" alt="อธิบายรูป" caption="คำบรรยาย" %}
{% include youtube.html id="AbC123xyz_0" title="ชื่อคลิป" %}
```

แชทจำลอง, ตารางของจริง/ของปลอม (`vs`), สูตรจับมุกหลอก (`formula`) ดูโค้ด HTML ในบทความแรกแล้วก๊อปไปแก้ข้อความ

ทริก: ห้ามใส่ `<script>` หรือ `style="..."` ในบทความ เพราะ CSP จะบล็อก

## ความปลอดภัยที่ใส่ไว้ในโค้ด

- Content-Security-Policy: โหลดสคริปต์ สไตล์ ฟอนต์ รูป จากเว็บนี้เท่านั้น อนุญาต iframe เฉพาะ youtube-nocookie.com
- ไม่มีสคริปต์หรือ style แบบ inline ไม่มีฟอร์ม ไม่มีคุกกี้ ไม่มีตัวติดตาม
- ข้อมูลคลิปถือเป็นข้อมูลไม่น่าเชื่อถือ: ตรวจรหัสวิดีโอด้วย regex และใส่ข้อความด้วย `textContent` เท่านั้น
- YouTube แบบ 2 คลิก: กดเล่นแล้วต้องกดยืนยันอีกครั้งหลังเห็นข้อความเรื่องคุกกี้ จำการยืนยันไว้แค่ในหน้านั้น (ไม่ใช้คุกกี้) iframe ใช้ `sandbox` และ `referrerpolicy`
- ลิงก์ออกนอกเว็บใช้ `rel="noopener noreferrer"`; ปุ่ม Fastwork รับเฉพาะลิงก์ `https://fastwork.co/`
- GitHub Action ใช้สิทธิ์ต่ำสุด (`contents: write`), pin action ด้วย commit SHA, จำกัดเวลา 5 นาที
- สคริปต์ Python ใช้ไลบรารีมาตรฐานเท่านั้น ปฏิเสธ XML ที่มี DOCTYPE/ENTITY จำกัดขนาดไฟล์ที่ดาวน์โหลด

ข้อจำกัด: GitHub Pages ตั้ง HTTP header เองไม่ได้ จึงกันการถูกฝังหน้าเว็บ (clickjacking) ด้วย `frame-ancestors` ไม่ได้ ความเสี่ยงต่ำเพราะเว็บไม่มีฟอร์มหรือปุ่มที่ทำธุรกรรม

**ห้ามอัปโหลดไฟล์ลูกค้าหรือข้อมูลส่วนบุคคลขึ้น repo นี้ เพราะเป็น repo สาธารณะ**

## สถิติคนเข้าเว็บและยอดดาวน์โหลด

- ใช้ Cloudflare Web Analytics (ไม่ใช้คุกกี้) ใส่ token ไว้ที่ `_config.yml` → `cf_analytics_token` ลบค่าออกเมื่อไหร่ ระบบจะหยุดนับทันที
- ดูยอดได้ที่ dash.cloudflare.com → Web Analytics
- ยอดดาวน์โหลด = ยอดเข้าหน้า `/download/guide/` (คู่มือ) และ `/download/card/` (การ์ด) หน้าเหล่านี้เริ่มโหลดไฟล์ให้อัตโนมัติ และตั้งไม่ให้ Google เก็บ
- ถ้าจะแจกไฟล์ใหม่ ให้ลิงก์ไปที่หน้าคั่นแบบนี้ ไม่ลิงก์ไปที่ไฟล์ PDF ตรง ๆ จะได้นับยอดได้
