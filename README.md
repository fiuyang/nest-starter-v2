# 📊 Nest Starter API V2

A starter project built with **NestJS** API project.

---

## 🚀 Features

- 👥 User Management ✅
- 🔒 Sign in, sign up, and logout with JWT authentication ✅
- 🧾 Swagger API Documentation ✅
- 🔁 Database Seeding 🚧 (ongoing)
- ⚙️ MikroORM Migrations 🚧 (ongoing)
- 🐳 Dockerized 🚧 (ongoing)
---

## 🧰 Technologies Used

- [NestJS](https://nestjs.com)
- [MikroORM](https://mikro-orm.io)
- [Swagger](https://swagger.io)
- [JWT](https://jwt.io)
---

## ⚙️ Getting Started

### 1. Clone the Repository

```bash
git clone git@github.com:fiuyang/nest-starter-v2.git
cd nest-starter-v2
```

### 2. Setup Environment Variables

```bash
cp .env.example .env
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the Application

```bash
# Development
npm run start

# Watch mode
npm run start:dev

# Production
npm run start:prod
```

---

## 🧩 MikroORM CLI Commands

```bash
# Create a new migration
npm run mikro:create

# Run all pending migrations
npm run mikro:up

# Revert the latest migration
npm run mikro:down

# Run all seeders
npm run mikro:seeder

# List all migrations
npm run migration:list
```

---

## 📄 API Documentation

Access Swagger UI at:

> http://localhost:3000/api/docs/

---

## 🤝 Support

NestJS is an MIT-licensed open source project. You can support them by becoming a sponsor:  
🔗 https://docs.nestjs.com/support

---

## 👤 Author

- Kamil Myśliwiec – [Twitter](https://twitter.com/kammysliwiec)
- Website – [https://nestjs.com](https://nestjs.com)
- Twitter – [@nestframework](https://twitter.com/nestframework)

---

## 📜 License

This project is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE)
