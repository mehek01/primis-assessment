# Primis Assessment - Full Stack Application

##  Overview

This project is a full-stack application built as part of the **Lead Developer Assessment**.

It includes:

- A **Next.js frontend** for user management
- A **NestJS backend** with JWT authentication and CRUD APIs

The application demonstrates clean architecture, modular structure, and scalable design.

---

## Tech Stack

### Frontend

- Next.js (App Router)
- React.js
- TypeScript
- MUI (Material UI)

### Backend

- NestJS
- TypeScript
- JWT Authentication

---

##  Features

###  Frontend

- User list displayed in a responsive table
- Add new user via modal form
- Edit existing user with pre-filled data
- Form validation (required fields, email validation)
- Fully responsive UI (mobile + desktop)
- Clean and modular component structure

---

###  Backend

- User CRUD APIs
- JWT-based authentication
- Protected routes using Auth Guard
- Modular architecture (Auth + Users)
- In-memory data storage (can be replaced with DB)

---

##  Project Structure

```
primis-assessment/
│
├── frontend/        # Next.js application
├── backend/         # NestJS API
└── README.md
```

---

##  Setup Instructions

###  Clone the Repository

```
git clone <https://github.com/mehek01/primis-assessment.git>
cd primis-assessment
```

---

###  Backend Setup

```
cd backend
npm install
npm run start:dev
```

Backend runs on:

```
http://localhost:3000
```

###  Frontend Setup

```
cd frontend
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:3001 (or 3000 if available)
```

## API Endpoints

### Auth

- `POST /auth/login` → Returns JWT token

### Users

- `GET /users` → Get all users (Protected)
- `POST /users` → Create user
- `PATCH /users/:id` → Update user
- `DELETE /users/soft/:id` → Soft delete
- `DELETE /users/hard/:id` → Hard delete

---

##  Key Design Decisions

- Used **modular architecture** for scalability
- Implemented **JWT authentication with route guards**
- Chose **in-memory storage** for simplicity and faster setup
- Easily replaceable with MySQL using TypeORM
- Followed **TypeScript strict typing** across the project
- Built reusable and maintainable components

##  Responsiveness

- Mobile-first approach using MUI breakpoints
- Scrollable table for smaller screens
- Adaptive layouts for different screen sizes

##  Future Improvements

* Integrate real database (MySQL/PostgreSQL)
* Add pagination and search
* Improve form validation with libraries like React Hook Form
* Add unit and integration tests

## Author

**Mehak Agnani**

## Notes

This project was completed within the given time constraint, focusing on:

- Clean code
- Maintainable structure
- Practical implementation
