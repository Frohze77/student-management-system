# 🎓 Student Management System (Full-Stack)

ระบบบริหารจัดการข้อมูลนักเรียนและวิเคราะห์ผลการเรียนแบบครบวงจร พัฒนาด้วยสถาปัตยกรรมแยกส่วนระหว่าง **React (Frontend)** และ **Spring Boot REST API (Backend)** รองรับการคำนวณเกรดอัตโนมัติ การจัดการนักเรียนทุน และการแสดงผลข้อมูลเชิงสถิติแบบ Real-time

---

## ✨ ฟีเจอร์หลัก (Key Features)

- **📊 Interactive Dashboard & Analytics:** แสดงผลสรุปภาพรวม (จำนวนนักเรียน, คะแนนเฉลี่ย, อัตราการสอบผ่าน) พร้อมกราฟแท่ง (Bar Chart) และกราฟวงกลม (Doughnut Chart) วิเคราะห์สัดส่วนเกรด A–F
- **🌓 Dark / Light Mode:** รองรับการสลับธีมมืดและสว่าง พร้อมบันทึกการตั้งค่าของผู้ใช้ผ่าน `localStorage`
- **🧩 OOP Polymorphism Design:** แยกประเภทข้อมูลระหว่าง `นักเรียนทั่วไป (Student)` และ `นักเรียนทุน (ScholarshipStudent)` ที่สามารถคำนวณคะแนนโบนัสและเกรดสุทธิอัตโนมัติ
- **🛡️ Backend Data Validation:** ตรวจสอบความถูกต้องของข้อมูลฝั่งเซิร์ฟเวอร์ด้วย Jakarta Validation พร้อมส่งข้อความแจ้งเตือนที่เข้าใจง่ายกลับไปยังหน้าเว็บ
- **💾 Persistent Database:** บันทึกข้อมูลลงไฟล์ฐานข้อมูลถาวร (H2 File-based Storage) ข้อมูลไม่สูญหายเมื่อรีสตาร์ทเซิร์ฟเวอร์
- **🔍 Search, Filter & Full CRUD:** ค้นหาตามชื่อ กรองตามประเภทนักเรียน และแก้ไขข้อมูลครบทุกฟิลด์ผ่านหน้าต่าง Modal

---

## 🛠️ เทคโนโลยีที่ใช้ (Tech Stack)

| ส่วนประกอบ | เทคโนโลยี |
| :--- | :--- |
| **Frontend** | React 18, Vite, Chart.js (`react-chartjs-2`), CSS Variables |
| **Backend** | Java 17+, Spring Boot 3, Spring Web (REST API), Spring Data JPA |
| **Database & Validation** | H2 Database (File-based), Hibernate, Jakarta Bean Validation |

---

## 🏗️ โครงสร้างโปรเจกต์ (Project Structure)

```text
student-management-fullstack/
├── backend/                 # Spring Boot REST API
│   └── src/main/java/com/example/demo/
│       ├── controller/      # จัดการ HTTP Requests & CORS
│       ├── service/         # Business Logic และการคำนวณ
│       ├── repository/      # เชื่อมต่อฐานข้อมูลผ่าน Spring Data JPA
│       ├── model/           # คลาส Student และ ScholarshipStudent (OOP)
│       └── exception/       # จัดการ Validation Error Responses
└── frontend/                # React + Vite Dashboard
    └── src/
        ├── App.jsx          # Main UI, State Management และ Charts
        └── App.css          # Responsive Styling & Dark Mode Theme

🚀 วิธีการติดตั้งและรันโปรเจกต์ (Getting Started)
1. รันฝั่ง Backend (Spring Boot)
Bash
cd student-javabackend
mvnw spring-boot:run
Backend API จะทำงานที่ http://localhost:8080

2. รันฝั่ง Frontend (React)
เปิด Terminal อีกหน้าต่างหนึ่ง แล้วรันคำสั่ง:

Bash
cd student-frontend
npm install
npm run dev
เปิดเบราว์เซอร์ไปที่ http://localhost:5173 เพื่อเริ่มใช้งาน