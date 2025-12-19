# Clueso.io Clone

A high-level full‑stack clone of **Clueso.io**, built to demonstrate product understanding, system design, and production‑ready engineering practices. This project implements all core workflows of the Clueso platform including authentication, feedback collection, admin management, and AI‑powered insights using Gemini 2.5 Flash.

---

## 🚀 Features Overview

### 1. User Onboarding & Authentication

* User signup and login
* Admin login with extra verification code
* JWT‑based session management
* Secure logout and protected routes

### 2. Dashboard Experience

* Role‑based dashboard (User / Admin)
* Protected routing (no token → redirect to login)
* Clean navigation flow: Login → Dashboard → Logout

### 3. Feedback Collection

* Users can submit feedback
* Feedback stored securely in PostgreSQL
* Users cannot view any feedback (privacy enforced)
* Admin can view all feedback
* Admin can delete feedback

### 4. AI‑Powered Insights (Gemini 2.5 Flash)

* Admin‑only AI insights section
* Feedback summarized using **Gemini 2.5 Flash**
* Automatic fallback to mock insights if API key is missing
* Designed to be easily replaceable with any LLM

### 5. Data Management

* PostgreSQL database
* Prisma ORM
* Proper relational schema (User ↔ Feedback)
* Secure CRUD operations

### 6. System Communication

* Frontend ↔ Backend via REST APIs
* JWT authorization headers
* Environment‑based configuration
* AI service integration

---

## 🏗 Tech Stack

**Frontend**

* Next.js (App Router)
* TypeScript
* React Hooks

**Backend**

* NestJS
* Prisma ORM
* PostgreSQL
* JWT Authentication

**AI Integration**

* Google Gemini API (Gemini 2.5 Flash)

---

## 📁 Project Structure

```
clueso-clone/
├── backend/
│   ├── src/
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   ├── feedback/
│   │   │   └── insights/
│   │   ├── common/
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── prisma/
│   │   └── schema.prisma
│   └── .env
│
├── frontend/
│   └── apps/web/
│       ├── app/
│       │   ├── login/
│       │   ├── dashboard/
│       │   └── logout/
│       ├── components/
│       │   └── FeedbackForm.tsx
│       └── .env.local
```

---

## ⚙️ Environment Setup

### Backend `.env`

```env
DATABASE_URL=postgresql://<user>:<password>@<host>:5432/<db>
JWT_SECRET=your_jwt_secret
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=adminpassword
ADMIN_CODE=admincode
GEMINI_API_KEY=optional_gemini_api_key
```

### Frontend `.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api/v1
```

---

## ▶️ How to Run Locally

### Backend

```bash
cd backend
npm install
npx prisma migrate dev
npm run start:dev
```

Backend runs on: `http://localhost:3001`

### Frontend

```bash
cd frontend/apps/web
npm install
npm run dev
```

Frontend runs on: `http://localhost:3000`

---

## 🔐 Roles & Access Control

| Role  | Permissions                                                 |
| ----- | ----------------------------------------------------------- |
| User  | Login, submit feedback                                      |
| Admin | Login, view feedback, delete feedback, generate AI insights |

---

## 🤖 AI Insights Design

* Feedback messages are aggregated on the backend
* Sent to Gemini 2.5 Flash with a summarization prompt
* If Gemini API key is unavailable, system falls back to mock insights
* Ensures reliability during evaluation and local development

---

## 📌 Design Decisions & Assumptions

* Browser extension is skipped and documented (allowed by assignment)
* Feedback visibility restricted to admin only (privacy‑first design)
* Mock AI fallback used to avoid hard dependency on external APIs
* Focused on feature parity and workflows over pixel‑perfect UI

---

## 🎥 Demo Video

A demo video showcasing:

* User signup & login
* Feedback submission
* Admin dashboard
* Feedback deletion
* AI insights generation

(Link to be added)

---

## ✅ Assignment Coverage Summary

| Requirement          | Status |
| -------------------- | ------ |
| Authentication       | ✅      |
| Dashboard            | ✅      |
| Feedback             | ✅      |
| AI Insights          | ✅      |
| Data Management      | ✅      |
| System Communication | ✅      |

**All 6 core features implemented (100%).**

---

## 👨‍💻 Author

Built as a technical assignment to demonstrate full‑stack engineering, system design, and product thinking.
