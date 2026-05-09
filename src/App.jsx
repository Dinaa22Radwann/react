import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import AddStudent from "./pages/AddStudent";
import StudentsDetails from "./pages/StudentsDetails";
import Navbar from "./components/Navbar";
import { useState } from "react";
import studentsData from "./data/students.json";

function App() {
  const [students, setStudents] = useState(studentsData);

  const addStudent = (newStudent) => {
    setStudents([...students, newStudent]);
  };

  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard students={students} />} />
        <Route
          path="/students"
          element={
            <Students students={students} deleteStudent={deleteStudent} />
          }
        />

        <Route
          path="/add-student"
          element={<AddStudent addStudent={addStudent} />}
        />
        <Route
          path="/student/:id"
          element={<StudentsDetails students={students} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
