# Prisma Setup Guide (Using Prisma v6.19.0 with MySQL)

## 1. Install Prisma (Fix Version)
```bash
npm install prisma@6.19.0
npm install @prisma/client@6.19.0


— Prisma Init ตาม pattern สไลด์
npx prisma init

— ตั้งค่า DATABASE_URL
ไฟล์ .env:
DATABASE_URL="mysql://root:password@localhost:3306/sakila"


— สร้าง Data Model ใน schema.prisma
npx prisma db pull


— Generate Prisma Client
npx prisma generate

— ทดสอบด้วย Test Script
สร้างไฟล์ test-prisma.js

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const customers = await prisma.customer.findMany();
  console.log(customers);
}

main();

รัน:
node test-prisma.js
