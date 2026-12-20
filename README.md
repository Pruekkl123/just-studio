<div align="center">

<img src="images/logo.png" alt="Just Studio" width="180">

# Just Studio

เว็บไซต์ทางการของ Just Studio บริษัทแม่ของ **W.W.N (Worldwide News)**

<a href="https://kinastudio.dpdns.org/"><img src="images/partner-kina-studio.svg" alt="Partner with Kina Studio" height="32"></a>

</div>

## เกี่ยวกับเว็บนี้

- รองรับมือถือ แท็บเล็ต และแล็ปท็อป
- สลับภาษาไทย / อังกฤษ
- เมนู Quick Access ไปยังประกาศ เว็บข่าว ปฏิทินอัปเดต ตัวอย่างวิดีโอ และช่องทางข้อมูลต่างๆ
- เขียนด้วย HTML, CSS และ JavaScript ล้วน ไม่ต้อง build

## โครงสร้างไฟล์

| ไฟล์ | หน้าที่ |
| --- | --- |
| `index.html` | หน้าแรก |
| `feedback.html` | หน้าติชม (ฟอร์มยังไม่เชื่อมปลายทางรับข้อความ) |
| `admin.html` | หน้าผู้ดูแล (ต้องมี API `/api/admin` ซึ่งไม่ได้อยู่ใน repo นี้) |
| `js/main.js` | ข้อความสองภาษา ลิงก์ และการทำงานของหน้าแรก |
| `js/feedback.js` | การทำงานของหน้าติชม |
| `images/` | โลโก้ ไอคอน และป้ายพาร์ตเนอร์ |
| `_headers` | Security headers และ cache (มีผลบน Cloudflare Pages) |

## แก้ไขเนื้อหา

ทั้งหมดอยู่ใน `js/main.js`

- **ลิงก์ Quick Access:** แก้ที่ `LINKS` ที่เดียว ใช้ทั้งสองภาษา
- **ข้อความ:** แก้ที่ `I18N` ทั้งส่วน `th` และ `en`
- **แบรนด์ พาร์ตเนอร์ และช่องทางติดต่อ:** แก้ที่ `SITE`

หลังแก้ไฟล์ใน `js/` ให้เพิ่มเลข `?v=1` ใน HTML ที่เรียกไฟล์นั้น เพื่อให้ผู้ชมได้ไฟล์ใหม่ทันที

## เปิดดูในเครื่อง

```bash
python3 -m http.server 8000
```

แล้วเปิด http://localhost:8000

## Deploy (Cloudflare Pages)

1. เชื่อม repo นี้กับ Cloudflare Pages
2. ตั้ง Framework preset เป็น **None** เว้น Build command ว่าง และตั้ง Build output directory เป็น `/`
3. ทุกครั้งที่ merge เข้า `main` เว็บจะอัปเดตอัตโนมัติ

## Partner

**Partner with [Kina Studio](https://kinastudio.dpdns.org/)**: พาร์ตเนอร์ผู้ร่วมพัฒนาเครือข่ายและระบบดิจิทัล

## Copyright

Copyright © 2026 Just Studio. All rights reserved.
