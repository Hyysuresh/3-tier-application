# Nexus Gear - Full Stack Product Store & Dashboard

This repository contains a full-stack **Premium Tech Gadget Store & Inventory Dashboard** built with a **Next.js** frontend, a **Node.js/Express** backend, and a **MySQL** database.

---

## Project Structure

```
small/
├── frontend/             # Next.js App (React, CSS Modules)
├── backend/              # Node.js/Express API (MySQL connection, endpoints)
└── mysql/                # Database scripts (schema.sql, seed.sql)
```

---

## Getting Started

### 1. Database Setup (MySQL)
1. Ensure your local MySQL server is running.
2. Initialize the schema and seed data by running the SQL files in the `mysql` directory.
   - For detailed instructions, refer to [mysql/README.md](file:///c:/Users/dell/Desktop/small/mysql/README.md).
3. Update database credentials in the backend environment file:
   - File: [backend/.env](file:///c:/Users/dell/Desktop/small/backend/.env) (Update `DB_USER` and `DB_PASSWORD` if necessary).

### 2. Run Backend Server (Node.js)
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Run in development mode:
   ```bash
   npm run dev
   ```
   *The backend will run on [http://localhost:3001](http://localhost:3001).*

### 3. Run Frontend Server (Next.js)
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Run in development mode:
   ```bash
   npm run dev
   ```
   *The frontend will run on [http://localhost:3000](http://localhost:3000).*

---

## Smart Standalone Mode
If your MySQL service is offline or not yet configured, the frontend detects this and automatically runs in **Standalone Mock Mode**. 
- In this mode, the app uses a rich set of fallback local products and reviews, storing edits in your browser's `localStorage` so that CRUD operations, search filters, and product review submissions work out of the box!
- Once the Node.js API and MySQL server are online, click the **Retry Connection** button to sync live from the database.
