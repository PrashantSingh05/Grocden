# 🛒 Grocden — Quick Commerce Grocery App

A full-stack grocery delivery web application built with the MERN stack.

## 🚀 Tech Stack
- **Frontend:** React.js
- **Backend:** Node.js + Express
- **Database:** MongoDB
- **Auth:** JWT + Bcrypt
- **Charts:** Recharts

## ✨ Features

### Customer Side
- Signup & Login with JWT auth
- Browse products with search & category filter
- Add to cart with quantity control
- Apply coupon codes for discounts
- Place orders (COD or Online)
- Track order status

### Admin Dashboard
- Dashboard with stats & revenue charts
- Manage products (add/edit/delete)
- Manage & update order status
- Assign delivery staff to orders
- View all customers
- Create & manage coupons
- View all transactions

## 🛠️ Setup Instructions

### Prerequisites
- Node.js
- MongoDB
- npm

### Backend Setup
cd backend
npm install
Create .env file with:
MONGO_URI=mongodb://localhost:27017/quickcommerce
PORT=5000
JWT_SECRET=your_secret_key
npm run dev

### Frontend Setup
cd frontend
npm install
npm start

## 📱 Coming Soon
- Razorpay Payment Integration
- React Native Mobile App
- Deployment