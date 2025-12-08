# Prisma Setup Guide (Using Prisma v6.19.0 with MySQL)

## 1. Install Prisma (Fix Version)

> npm install prisma@6.19.0
> npm install @prisma/client@6.19.0

## 2. Prisma Init ตาม pattern สไลด์
> npx prisma init

## 3. ตั้งค่า DATABASE_URL

แก้ไฟล์ .env:

> DATABASE_URL="mysql://root:password@localhost:3306/sakila"

## 4. สร้าง Data Model ใน schema.prisma ด้วยคำสั่ง db pull
> npx prisma db pull

## 5. Generate Prisma Client
> npx prisma generate

## 6. ทดสอบด้วย Test Script

> สร้างไฟล์ test-prisma.js:
```bash
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const customers = await prisma.customer.findMany();
  console.log(customers);
}

main();
```

## รันคำสั่ง:

> node test-prisma.js
