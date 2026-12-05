# Week 2 — Student Registration & Management App (React)

Interactive React.js application for registering, viewing, searching, editing, and deleting student records with form validation.

## Features
- **Student Registration Form**: Controlled inputs with client-side validation (name, unique roll number, email, 10-digit mobile number, department, academic year, and 0–10 CGPA)
- **Display Student Details**: Responsive table on desktop, card view on mobile, plus a detailed profile modal
- **Search, Filter & Sort**: Instant search across name, roll number, email, and department, plus department filter and sorting
- **Edit & Delete**: In-place form editing and delete actions with `localStorage` persistence
- **Modular Components**: `HeaderStats`, `StudentForm`, `SearchFilterBar`, `StudentTable`, and `StudentDetailModal`

## Getting Started

```bash
npm install
npm run dev
```

## Run Tests & Build

```bash
npm test
npm run build
```
