# Pad Le Betaa – GTU Educational Platform

**Pad Le Betaa – GTU** is a complete, production-ready full-stack educational website designed specifically for Gujarat Technological University (GTU) students to access study materials, handwritten notes, exam updates, and GTU IMP question banks.

---

## 🌟 Key Features

### 1. Student Portal (No Registration Required)
- **Home (`/`)**: Hero section, tagline, GTU breaking news ticker, advertisement banners, GTU semester selector, and featured study materials.
- **Study Material (`/study-material`)**: Filter by **Semester (1 to 8)**, **Subject**, and **Access Type (FREE vs PAID)**.
- **News & Updates (`/news`)**: GTU exam notices, timetable announcements, and portal updates.
- **About & Contact (`/about`)**: Social media links (YouTube, Telegram, Instagram), contact info, and platform details.

### 2. Note Access & Payment Flow
- **FREE Notes**: Click **"Access Material"** to immediately open the external material link (Google Drive / PDF).
- **PAID Notes**: Displays price and **"Buy / Get Access"**. Shows admin-configured **UPI QR code**, UPI ID, and payment instructions. Student submits their Name, Email, and 12-digit UPI Reference / UTR number.
- **Security**: Paid material links are **NEVER exposed publicly**. They are only released via `/api/payments/verify` after Admin approves the UTR request.

### 3. Secure Admin Panel (`/admin`)
- **Admin Login (`/admin/login`)**: Default credentials (`admin@padlebetaa.com` / `admin123`) protected by JWT tokens.
- **Dashboard**: Real-time stats for Total Materials, Free/Paid breakdown, Pending Payments, GTU News, and Banner Ads.
- **Materials Management**: Add, edit, delete, and toggle published status for free & paid notes.
- **News Management**: Add, edit, delete GTU announcements.
- **Advertisement Management**: Upload and configure banner ads and target links.
- **Payment Verification**: 1-click **Approve / Reject** for student UTR submissions.
- **Website Settings**: Update site name, tagline, logo URL, UPI ID, UPI QR code URL, contact details, and social links dynamically.

---

## 🛠️ Technology Stack

- **Framework**: Next.js 14 (App Router, Server Actions, & Route Handlers)
- **Database**: SQLite with Prisma ORM
- **Authentication**: JWT & Bcrypt password hashing for Admin APIs
- **Icons & Styling**: Tailwind CSS (Pink + White + Orange theme), Lucide React

---

## 📁 Database Schema (Prisma)

- `Admin`: id, email, passwordHash, createdAt
- `Material`: id, title, semester, subject, unit, description, type (`FREE`/`PAID`), price, materialUrl, thumbnail, status, createdAt, updatedAt
- `News`: id, title, description, date, status, createdAt
- `Advertisement`: id, title, imageUrl, redirectUrl, status, createdAt
- `PaymentRequest`: id, materialId, studentName, studentEmail, paymentReference, amount, status (`PENDING`/`APPROVED`/`REJECTED`), createdAt, verifiedAt
- `Settings`: id, logoUrl, websiteName, tagline, youtubeUrl, telegramUrl, instagramUrl, contactInfo, upiId, paymentQrUrl

---

## 🚀 Quick Start Guide

### 1. Environment Setup
Create a `.env` file in the root directory (refer to `.env.example`):
```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-jwt-secret-key"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 2. Database Sync & Seed
```bash
npx prisma generate
npx prisma db push --force-reset
node prisma/seed.js
```

### 3. Run Locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

- Admin Panel: [http://localhost:3000/admin](http://localhost:3000/admin)
- Admin Login: `admin@padlebetaa.com` | Password: `admin123`
