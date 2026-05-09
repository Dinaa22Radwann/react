# Student Management System

A Single Page Application (SPA) built with React that simulates a school dashboard. Users can view, add, and delete students, as well as browse individual student details.

## Features

- Dashboard with total student and grade counts
- Students list with cards showing name, age, grade, and status
- Add student form with input validation
- Student details page per student
- Client-side routing with React Router

## Tech Stack

- React 18
- React Router DOM
- Vite
- CSS (custom styling)

## Setup & Run

1. **Clone or download the project**

2. **Navigate to the project folder**
   ```bash
   cd student-management-system
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser** and go to `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx        # Navigation bar
│   └── StudentCard.jsx   # Student card component
├── pages/
│   ├── Dashboard.jsx     # Home page with summary cards
│   ├── Students.jsx      # All students list
│   ├── AddStudent.jsx    # Add student form
│   └── StudentsDetails.jsx # Individual student details
├── data/
│   └── students.json     # Local student data
└── App.jsx               # Root component with routing
```

## Team

| Member | Role |
|--------|------|
| Member 1 | Routing & Layout |
| Member 2 | UI Components |
| Member 3 | State & Data |
| Member 4 | Forms & Validation |
