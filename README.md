# Slooze Frontend – Commodities Management System

This project is a **React + Vite frontend application** built as part of the **Slooze Take-Home Challenge**.  
It demonstrates **authentication, role-based access control, protected routes, and product management UI**.

---

## 🚀 Features

### 🔐 Authentication
- Login using role selection
- Session handled using React Context API

### 👥 Role-Based Access
- **Manager**
  - Can access Dashboard
  - Can view Products
- **Store Keeper**
  - Can view Products only
  - Restricted from Dashboard

### 🛡 Protected Routes
- Unauthorized users are redirected
- Role-based route protection using `react-router-dom`

### 📦 Products
- Products loaded from mock data
- Clean and simple UI

### 🎨 UI
- Light / Dark mode support
- Responsive layout
- Navbar navigation

---

## 🛠 Tech Stack
- React
- Vite
- React Router DOM
- Context API
- HTML, CSS, JavaScript

---

## 📂 Project Structure

src/
├── components/
│ └── ProtectedRoute.jsx
├── context/
│ └── AuthContext.jsx
├── data/
│ └── products.js
├── pages/
│ ├── Login.jsx
│ ├── Dashboard.jsx
│ └── Products.jsx
├── App.jsx
├── main.jsx
├── index.css

---

## ▶️ Run Locally

```bash
npm install
npm run dev
http://localhost:5173
🌐 Routes
Route	Access
/	Login
/dashboard	Manager only
/products	Authenticated users
👤 Roles
Role	Access
Manager	Dashboard + Products
Store Keeper	Products
📌 Notes

Backend APIs are mocked as allowed in the challenge

Focus is on frontend architecture and role-based access

👨‍💻 Author

Mohamed Gani
B.Sc Computer Science
Full Stack Developer (Fresher)