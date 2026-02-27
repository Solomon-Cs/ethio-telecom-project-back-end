# Personal Finance Tracker – Backend  
**Ethio Telecom Full Stack Development Project Assignment**

Secure, type-safe REST API built with **NestJS**, **Prisma ORM**, and **PostgreSQL** to manage users, transactions (income/expenses), categories, budgets, and financial goals.

<br>

## 🚀 Quick Start – Run Locally

```bash
# 1. Clone the repository
git clone <your-backend-repository-url>
cd ethio-telecom-project-back-end

# 2. Install dependencies
npm install

# 3. Create and configure environment file
cp .env
# ⚠️ Edit .env → fill DATABASE_URL, etc.

# 4. Run migrations + generate Prisma Client (creates tables)
npx prisma migrate dev --name init

# 5. Seed database with sample data (users, categories, transactions)
npx prisma db seed
# or: npm run seed

# 6. Start dev server (with hot-reload)
npm run start:dev

# 7. Open in browser
# → http://localhost:7001/docs

## 🚀 Production URL
# → https://ethio-telecom-project-back-end.onrender.com/docs
