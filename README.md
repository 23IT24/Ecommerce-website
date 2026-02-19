# Amazon Clone MVP (Full Stack) — Ready to Run

This is a **fully working MERN** project that includes:
- User auth (signup/login) + forgot password (OTP) + reset password
- Categories + product listing + search
- Product details → add to cart → cart page
- Checkout with **Cash on Delivery (default)**
- Coupon/offer apply
- Orders + order tracking timeline
- Notifications to user + admin (in-app, and optional email if SMTP configured)
- Admin dashboard to manage orders, products, categories, users, coupons

## 1) Prerequisites
- Node.js 18+ (recommended)
- MongoDB running locally (or MongoDB Atlas)

## 2) Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# edit MONGO_URI + JWT_SECRET if needed
npm run seed
npm run dev
```
Backend runs on: http://localhost:5000

Seed creates:
- Admin: admin@demo.com / Admin@123
- Categories, Products, Coupons

## 3) Frontend Setup
```bash
cd ../frontend
npm install
cp .env.example .env
npm run dev
```
Frontend runs on: http://localhost:5173

## 4) How to Use
1. Open http://localhost:5173
2. Sign up as a user and shop
3. Admin login: admin@demo.com / Admin@123
4. Admin can update order status; when status becomes **DELIVERED**, notifications are created for both user and admin.

## Notes
- Forgot password sends OTP to email **if SMTP is configured**.
- Without SMTP, OTP is shown in console and also returned as `devOtp` to keep the project easy to test.
