# Slooze Frontend – Commodities Management System

A **React + Vite frontend application** built as part of the **Slooze Take-Home Challenge**.  
This project demonstrates **authentication, role-based access control, protected routes**, and a clean **commodities management UI**.

---

## 🚀 Features

### 🔐 Authentication
- Role-based login (Manager / Store Keeper)
- Session handling using **React Context API**

### 👥 Role-Based Access Control
**Manager**
- Access to Dashboard
- View Products

**Store Keeper**
- View Products only
- Restricted from Dashboard

### 🛡 Protected Routes
- Unauthorized users are redirected
- Role-based route protection using **react-router-dom**

### 📦 Products Management
- Products loaded from mock data
- Simple and readable product listing UI

### 🎨 UI & UX
- Light / Dark mode support
- Responsive layout
- Navigation bar for easy access

---

## 🛠 Tech Stack
- **React**
- **Vite**
- **React Router DOM**
- **Context API**
- **HTML, CSS, JavaScript**

---

## 📂 Project Structure
src/
├── components/
│ ├── Navbar.jsx
│ └── ProtectedRoute.jsx
├── context/
│ ├── AuthContext.jsx
│ └── ThemeContext.jsx
├── data/
│ └── products.js
├── pages/
│ ├── Login.jsx
│ ├── Dashboard.jsx
│ └── Products.jsx
├── App.jsx
├── main.jsx
└── index.css

yaml
Copy code

---

## ▶️ Run Locally
```bash
npm install
npm run dev
Open: http://localhost:5173

🌐 Routes & Access
Route	Access Level
/	Login
/dashboard	Manager only
/products	Authenticated users

👤 Roles Summary
Role	Permissions
Manager	Dashboard + Products
Store Keeper	Products only

📌 Notes
Backend APIs are mocked, as allowed in the challenge

Focus is on frontend architecture, security, and UX

Built with scalability and clean code practices in mind

👨‍💻 Author
Mohamed Gani
B.Sc Computer Science
Frontend / Full Stack Developer (Fresher)

📧 ganihasan43@gmail.com
🌍 Chennai, India
