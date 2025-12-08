# Prisma Setup Guide (Using Prisma v6.19.0 with MySQL)

## 1. Install Prisma (Fix Version)
```bash
npm install prisma@6.19.0
npm install @prisma/client@6.19.0
```

## 2. Prisma Init ตาม pattern สไลด์
```bash
npx prisma init
```

## 3. ตั้งค่า DATABASE_URL

แก้ไฟล์ .env:

> DATABASE_URL="mysql://root:password@localhost:3306/sakila"

## 4. สร้าง Data Model ใน schema.prisma ด้วยคำสั่ง db pull
```bash
npx prisma db pull
```

## 5. Generate Prisma Client
```bash
npx prisma generate
```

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

# ⭐ Layer Structure ที่แนะนำ (ตามสไลด์ INT161)

## โครงสร้างโฟลเดอร์:
```bash
project/
│
├─ prisma/
│   └─ schema.prisma
│
├─ repositories/
│   └─ customer-repository.js
│
├─ services/
│   └─ customer-service.js
│
├─ controllers/
│   └─ customer-controller.js
│
├─ routes/
│   └─ customer-route.js
│
├─ test-prisma.js
├─ app.js
└─ package.json
```

# ⭐ 1) repositories/

# ใช้สื่อสารกับ database โดยตรงผ่าน Prisma Client
> repositories/customer-repository.js
```bash
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

module.exports = {
  findAll: async () => prisma.customer.findMany(),

  findById: async (id) =>
    prisma.customer.findUnique({
      where: { id },
    }),

  save: async (data) =>
    prisma.customer.create({
      data,
    }),

  update: async (data) =>
    prisma.customer.update({
      where: { id: data.id },
      data,
    }),

  deleteById: async (id) =>
    prisma.customer.delete({
      where: { id },
    }),
};
```
# ⭐ 2) services/

# มี logic ตรวจสอบข้อมูล เช่น validate body และประกอบข้อมูลก่อนส่งไปฐานข้อมูล
> services/customer-service.js
```bash
const repo = require('../repositories/customer-repository');

function validateBody(body) {
  if (!body.firstName || !body.lastName) {
    const err = new Error('Bad Request: Missing required fields');
    err.status = 400;
    throw err;
  }
}

module.exports = {
  getAll: async () => repo.findAll(),

  getById: async (id) => {
    const data = await repo.findById(id);
    if (!data) {
      const err = new Error(`Customer not found for ID ${id}`);
      err.status = 404;
      throw err;
    }
    return data;
  },

  add: async (body) => {
    validateBody(body);
    return repo.save(body);
  },

  update: async (id, body) => {
    validateBody(body);
    body.id = id;
    return repo.update(body);
  },

  remove: async (id) => repo.deleteById(id),
};

```

# ⭐ 3) controllers/

# รับ request → ส่งต่อให้ service → ตอบ response
> 📄 controllers/customer-controller.js
```bash
const service = require('../services/customer-service');

function sendError(req, res, e) {
  const status = e.status || 500;
  res.status(status).json({
    error: e.code || 'ERROR',
    message: e.message,
    path: req.originalUrl,
    timestamp: new Date(),
  });
}

function validateId(req, res) {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'ID must be a number',
    });
  }
  return id;
}

module.exports = {
  list: async (req, res) => {
    try {
      res.json(await service.getAll());
    } catch (e) {
      sendError(req, res, e);
    }
  },

  get: async (req, res) => {
    try {
      const id = validateId(req, res);
      res.json(await service.getById(id));
    } catch (e) {
      sendError(req, res, e);
    }
  },

  create: async (req, res) => {
    try {
      const created = await service.add(req.body);
      res.status(201).json(created);
    } catch (e) {
      sendError(req, res, e);
    }
  },

  update: async (req, res) => {
    try {
      const id = validateId(req, res);
      res.json(await service.update(id, req.body));
    } catch (e) {
      sendError(req, res, e);
    }
  },

  remove: async (req, res) => {
    try {
      const id = validateId(req, res);
      await service.remove(id);
      res.status(204).send();
    } catch (e) {
      sendError(req, res, e);
    }
  },
};


```


# ⭐ 4) routes/

# กำหนด path /customers
> 📄 routes/customer-route.js
```bash
const express = require('express');
const router = express.Router();
const controller = require('../controllers/customer-controller');

router.get('/', controller.list);
router.get('/:id', controller.get);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.delete('/:id', controller.remove);

module.exports = router;

```

# ⭐ 5) app.js (รวมทุกอย่างเข้าด้วยกัน)
> 📄 app.js
```bash
const express = require('express');
const app = express();

app.use(express.json());

const customerRoute = require('./routes/customer-route');
app.use('/customers', customerRoute);

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});



```
#  🚀 PART 1 Middleware

> ตั้งค่า DATABASE_URL
```bash
DATABASE_URL="mysql://root:password@localhost:3306/sakila"
JWT_SECRET="your-secret-key"
JWT_EXPIRE="30m"
APP_URL="http://localhost:3000"
```
# 🚀 PART 2 — Layer Structure
> โครงสร้างสุดท้ายจะกลายเป็น:
```bash
controllers/
services/
repositories/
routes/
middlewares/
utils/
errors/
```

# 🚀 PART 3 — Error Handler
> สร้างไฟล์: errors/error-response.js
```bash
export default {
  badRequest(message) {
    const e = new Error(message);
    e.status = 400;
    return e;
  },
  unauthorized(message) {
    const e = new Error(message);
    e.status = 401;
    return e;
  },
  forbidden(message) {
    const e = new Error(message);
    e.status = 403;
    return e;
  },
  notFound(message) {
    const e = new Error(message);
    e.status = 404;
    return e;
  },
  conflict(message) {
    const e = new Error(message);
    e.status = 409;
    return e;
  }
};
```
# 🚀 PART 4 — JWT Utility
> สร้างไฟล์: utils/jwt.js
```bash
import jwt from "jsonwebtoken";
import "dotenv/config";

export function generateToken(payload, expire = process.env.JWT_EXPIRE) {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: expire });
}

export function verifyToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET);
}
```
> ❗ ต้องติดตั้ง nodemailer ก่อน
```bash
npm install nodemailer
npm install dotenv
```
> /utils/email.js
```bash
import nodemailer from "nodemailer";
import "dotenv/config";

// 1) Create transporter (อันนี้คือการตั้งค่าการส่ง email)
export const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: process.env.SMTP_PORT || 587,
  secure: false,
  auth: {
    user: process.env.SMPTY_USER || process.env.SMTP_USER,
    pass: process.env.SMPTY_PASS || process.env.SMTP_PASS,
  },
});

// 2) Function ส่งอีเมลยืนยัน
export const sendVerificationEmail = async (email, token) => {
  const verifyUrl = `${process.env.APP_URL}/auth/verify-email`;

  const message = {
    from: `"Your App" <${process.env.SMTP_USER}>`,
    to: email,
    subject: "Verify your account",
    html: `
      <h2>Welcome!</h2>
      <p>Please click the button below to verify your email:</p>

      <form method="POST" action="${verifyUrl}" target="_blank">
        <input type="hidden" name="token" value="${token}">
        <button 
          style="background-color: green; padding: 10px; color: white; border: none; cursor: pointer;"
          type="submit">
          Confirm Email
        </button>
      </form>
    `,
  };

  console.log("Sending email:", message);

  // ***** เปิดใช้งานฟังก์ชันส่งจริง *****
  await transporter.sendMail(message);
};

```
## ⭐ เขียน .env ตัวอย่าง
```bash
APP_URL=http://localhost:3000

# Secret JWT
JWT_SECRET=mysupersecretkey
JWT_EXPIRE=7d

# Email Config
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=yourgmail@gmail.com
SMTP_PASS=your_app_password   # ไม่ใช่ password gmail ปกติ
```


# 🚀 PART 5 — Repository Layer
> สร้างไฟล์: repositories/user-repository.js
```bash
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const findByEmail = (email) =>
  prisma.user.findFirst({ where: { email } });

export const create = (data) =>
  prisma.user.create({ data });

export const findById = (id) =>
  prisma.user.findUnique({ where: { id } });

export const update = (id, data) =>
  prisma.user.update({ where: { id }, data });

```
# 🚀 PART 6 — Auth Service
## Register
## Verify Email
## Login
## Refresh Token
## Token Validation
> สร้างไฟล์: services/auth-service.js
```bash
import argon2 from "argon2";
import * as repo from "../repositories/user-repository.js";
import err from "../errors/error-response.js";
import { generateToken, verifyToken } from "../utils/jwt.js";

export const register = async (data) => {
  const exists = await repo.findByEmail(data.email);
  if (exists) throw err.conflict("Email exists");

  data.password = await argon2.hash(data.password);

  const user = await repo.create(data);

  const verifyTokenValue = generateToken({
    id: user.id,
    email: user.email,
    type: "VERIFY_EMAIL"
  }, "7d");

  return { user, verifyToken: verifyTokenValue };
};

export const verifyEmail = async (token) => {
  const decoded = verifyToken(token);
  const user = await repo.findById(decoded.id);

  if (!user) throw err.notFound("User not found");

  return repo.update(user.id, { active: true });
};

export const login = async (data) => {
  const user = await repo.findByEmail(data.email);
  if (!user) throw err.unauthorized("Invalid credentials");
  if (!user.active) throw err.unauthorized("User not active");

  const valid = await argon2.verify(user.password, data.password);
  if (!valid) throw err.unauthorized("Invalid password");

  const accessToken = generateToken({ id: user.id, role: user.role }, "15m");
  const refreshToken = generateToken({ id: user.id, type: "REFRESH" }, "7d");

  return { accessToken, refreshToken };
};

export const refresh = (token) => {
  const decoded = verifyToken(token);
  if (decoded.type !== "REFRESH") throw err.forbidden("Invalid refresh token");

  return generateToken({ id: decoded.id }, "15m");
};

```
# 🚀 PART 7 — Auth Middleware
> สร้างไฟล์: middlewares/auth.js
```bash
import { verifyToken } from "../utils/jwt.js";
import err from "../errors/error-response.js";

export function authenticate(req, res, next) {
  const header = req.headers.authorization;
  if (!header) return next(err.unauthorized("No token"));

  const [type, token] = header.split(" ");
  if (type !== "Bearer") return next(err.unauthorized("Invalid token format"));

  try {
    req.user = verifyToken(token);
    next();
  } catch {
    next(err.unauthorized("Invalid or expired token"));
  }
}

export function authorize(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role))
      return next(err.forbidden("Access denied"));

    next();
  };
}
```
# 🚀 PART 8 — Auth Controller
> สร้างไฟล์: controllers/auth-controller.js
```bash
import * as service from "../services/auth-service.js";

export const register = async (req, res, next) => {
  try {
    const result = await service.register(req.body);
    res.status(201).json(result);
  } catch (e) { next(e); }
};

export const verify = async (req, res, next) => {
  try {
    const { token } = req.body;
    const result = await service.verifyEmail(token);
    res.json(result);
  } catch (e) { next(e); }
};

export const login = async (req, res, next) => {
  try {
    const result = await service.login(req.body);
    res.json(result);
  } catch (e) { next(e); }
};

export const refresh = async (req, res, next) => {
  try {
    const token = req.cookies.refresh_token;
    const access_token = await service.refresh(token);
    res.json({ access_token });
  } catch (e) { next(e); }
};
```

# 🚀 PART 9 — Routes
> routes/auth-route.js
```bash
import express from "express";
import * as controller from "../controllers/auth-controller.js";
import { authenticate } from "../middlewares/auth.js";

const router = express.Router();

router.post("/register", controller.register);
router.post("/verify-email", controller.verify);
router.post("/login", controller.login);
router.post("/refresh", controller.refresh);
router.post("/logout", authenticate, (req, res) => {
  res.clearCookie("refresh_token");
  res.sendStatus(204);
});

export default router;
```

# 🚀 PART 10 — app.js รวมทุกอย่าง
> app.js
```bash
import express from "express";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth-route.js";
import customerRouter from "./routes/customer-route.js";
import { authenticate, authorize } from "./middlewares/auth.js";

const app = express();
app.use(express.json());
app.use(cookieParser());

app.use("/auth", authRouter);
app.use("/customers", authenticate, authorize("MANAGER"), customerRouter);

app.listen(3000, () => console.log("Running on port 3000"));
```

# 🎯 Error
> /errors/error-response.js
```bash
module.exports = {
  // ------------------------------------------------------
  // 404 Not Found
  // ------------------------------------------------------
  notFoundError: function (message) {
    const err = new Error(message);
    err.code = "NOT_FOUND";
    err.status = 404;
    return err;
  },

  // Helper: resource not found
  notFound: function (resourceId, resourceName) {
    return this.notFoundError(`${resourceName} not found for ID ${resourceId}`);
  },

  // ------------------------------------------------------
  // 409 Conflict (duplicate item)
  // ------------------------------------------------------
  conflictError: function (message) {
    const err = new Error(message);
    err.code = "CONFLICT";
    err.status = 409;
    return err;
  },

  duplicateItem: function (itemName, resourceName) {
    return this.conflictError(`${resourceName} already exists for ${itemName}`);
  },

  // ------------------------------------------------------
  // 400 Bad Request
  // ------------------------------------------------------
  badRequestError: function (message) {
    const err = new Error(message);
    err.code = "BAD_REQUEST";
    err.status = 400;
    return err;
  },

  // ------------------------------------------------------
  // 401 Unauthorized
  // ------------------------------------------------------
  unauthorizedError: function (message) {
    const err = new Error(message);
    err.code = "UNAUTHORIZED";
    err.status = 401;
    return err;
  }
};
```
>โครงสร้างควรเป็นแบบนี้:
```bash
project/
│
├── errors/
│    └── error-response.js
│
├── services/
│    └── auth-service.js
│
├── controllers/
│    └── auth-controller.js
│
└── routes/
     └── auth-route.js
```
