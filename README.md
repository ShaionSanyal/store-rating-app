# StoreRate — Full Stack Store Rating Platform

A complete web application for rating stores, built with **Express.js**, **PostgreSQL**, and **React.js**.

---

## 🏗️ Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Backend    | Node.js + Express.js              |
| Database   | PostgreSQL + Sequelize ORM        |
| Frontend   | React.js + React Router v6        |
| Auth       | JWT Bearer Tokens + bcryptjs      |
| Styling    | Custom CSS (dark theme)           |

---

## 📂 Project Structure

```
store-rating-app/
├── backend/
│   ├── src/
│   │   ├── config/         # Database config
│   │   ├── controllers/    # Route handlers
│   │   ├── middleware/     # Auth, validation
│   │   ├── models/         # Sequelize models
│   │   ├── routes/         # Express routes
│   │   └── index.js        # Entry point
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/     # Shared components
    │   ├── context/        # React Context (Auth)
    │   ├── pages/          # Page components
    │   │   ├── admin/
    │   │   ├── user/
    │   │   └── storeowner/
    │   ├── services/       # Axios API client
    │   ├── App.js
    │   └── index.js
    └── package.json
```

---

## 🚀 Setup & Run

### Prerequisites

- **Node.js** v16+ (https://nodejs.org)
- **PostgreSQL** v14+ (https://www.postgresql.org/download/)
- **VS Code** (https://code.visualstudio.com)

---

### Step 1: Set up PostgreSQL

1. Install PostgreSQL and ensure it's running
2. Create a database:

```sql
CREATE DATABASE store_rating_db;
```

---

### Step 2: Configure Backend

```bash
cd backend
cp .env.example .env
```

Edit `.env` with your PostgreSQL credentials:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=store_rating_db
DB_USER=postgres
DB_PASSWORD=yourpassword
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRES_IN=7d
```

---

### Step 3: Install & Start Backend

```bash
cd backend
npm install
npm run dev
```

The backend will:
- Connect to PostgreSQL
- Auto-sync the database schema
- Create a default admin account: `admin@storerating.com` / `Admin@123`
- Start on http://localhost:5000

---

### Step 4: Install & Start Frontend

Open a **new terminal**:

```bash
cd frontend
npm install
npm start
```

The React app will start on http://localhost:3000

---

## 🔐 Default Credentials

| Role          | Email                    | Password    |
|---------------|--------------------------|-------------|
| Admin         | admin@storerating.com    | Admin@123   |

> Normal users can self-register via /register

---

## 👥 User Roles & Features

### 🛡️ System Administrator
- Dashboard: total users, stores, ratings
- Add users (admin/normal) and stores
- View/filter all users and stores with sorting
- View user details including store owner ratings

### 👤 Normal User  
- Self-registration via signup form
- Browse all stores with search by name/address
- Submit ratings (1–5 stars) for stores
- Update their submitted ratings
- Change their password

### 🏪 Store Owner
- View their store's average rating
- See list of all users who rated their store
- Change their password

---

## ✅ Form Validations

| Field    | Rules                                                    |
|----------|----------------------------------------------------------|
| Name     | 20–60 characters                                         |
| Email    | Standard email format                                    |
| Password | 8–16 chars, ≥1 uppercase, ≥1 special character          |
| Address  | Max 400 characters                                       |

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint              | Description         |
|--------|-----------------------|---------------------|
| POST   | /api/auth/register    | Register new user   |
| POST   | /api/auth/login       | Login               |
| GET    | /api/auth/profile     | Get own profile     |
| PUT    | /api/auth/password    | Update password     |

### Admin (requires admin token)
| Method | Endpoint              | Description         |
|--------|-----------------------|---------------------|
| GET    | /api/admin/dashboard  | Stats overview      |
| GET    | /api/admin/users      | List users          |
| GET    | /api/admin/users/:id  | User detail         |
| POST   | /api/admin/users      | Create user         |
| GET    | /api/admin/stores     | List stores         |
| POST   | /api/admin/stores     | Create store        |

### Stores (requires any auth)
| Method | Endpoint                       | Description         |
|--------|-------------------------------|---------------------|
| GET    | /api/stores                   | List stores         |
| POST   | /api/stores/:id/rating        | Submit/update rating|

### Store Owner (requires store_owner token)
| Method | Endpoint                      | Description         |
|--------|-------------------------------|---------------------|
| GET    | /api/store-owner/dashboard    | Store + ratings     |

---

## 💡 VS Code Tips

1. Install **ESLint** and **Prettier** extensions
2. Use the built-in terminal: `` Ctrl+` ``
3. Split terminal to run backend + frontend simultaneously
4. Install **REST Client** extension to test API endpoints

---

## 🐛 Troubleshooting

**"ECONNREFUSED" error**: PostgreSQL is not running. Start it via Services or `pg_ctl start`.

**"relation does not exist"**: The DB hasn't synced yet. Wait a few seconds or restart the backend.

**Port 3000 in use**: Change in frontend `package.json` or kill the process.

**Port 5000 in use**: Change `PORT` in `.env`.
