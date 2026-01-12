# C1 Context

ระบบ Library Management System ถูกใช้งานโดย User ผ่าน Web Browser Web Client ติดต่อกับ Backend ผ่าน HTTP API
Backend ประมวลผลคำขอและจัดเก็บข้อมูลในฐานข้อมูล SQLite

- Actors

- User (Web Browser)

- System

- Library Management System

- External System

# C2 Contrainer Diagram แสดงโครงสร้าง Layered Architecture

\`\`\`
┌─────────────────────────────────────┐
│     Presentation Layer              │
│  ┌──────────────────────────────┐   │
│  │ Routes → Controllers         │   │
│  │ (HTTP Handling)              │   │
│  └──────────────────────────────┘   │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│     Business Logic Layer            │
│  ┌──────────────────────────────┐   │
│  │ Services → Validators        │   │
│  │ (Business Rules)             │   │
│  └──────────────────────────────┘   │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│     Data Access Layer               │
│  ┌──────────────────────────────┐   │
│  │ Repositories → Database      │   │
│  │ (SQL Queries)                │   │
│  └──────────────────────────────┘   │
└──────────────┬──────────────────────┘
               │
               ▼
          ┌──────────┐
          │  SQLite  │
          └──────────┘
\`\`\`
# 3. อธิบาย Responsibilities ของแต่ละ Layer

## 🔹 Presentation Layer

     - Responsibilities

     - รับ HTTP Request จาก Client

     - จัดการ Routing และ Controller

     - ส่ง Response กลับในรูปแบบ JSON

     - ไม่จัดการ Business Logic หรือ Database

## 🔹 Business Logic Layer

     - Responsibilities

     - ประมวลผล Business Rules

     - ตรวจสอบความถูกต้องของข้อมูล (Validation)

     - ควบคุมเงื่อนไข เช่น

     - ห้ามลบหนังสือที่ถูกยืม

     - ตรวจสอบรูปแบบ ISBN

     - เรียกใช้งาน Data Access Layer

## 🔹 Data Access Layer

     - Responsibilities

     - ติดต่อฐานข้อมูลโดยตรง

     - เขียน SQL Query

     - จัดการ CRUD Operation

     - ไม่รู้จัก HTTP หรือ Business Rule

# 4. Data Flow (Request → Response)

ตัวอย่างการเพิ่มหนังสือ (Create Book)

User ส่ง HTTP POST /api/books

Controller รับ Request

Service ตรวจสอบ Business Logic

Validator ตรวจสอบข้อมูล

Repository บันทึกข้อมูลลง SQLite

Database ส่งผลลัพธ์กลับ

Response ถูกส่งกลับไปยัง Client