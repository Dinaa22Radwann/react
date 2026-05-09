import { useNavigate } from "react-router-dom";

function Dashboard({students}) {
  const navigate = useNavigate();
  const totalGrades = new Set(students.map(s => s.grade)).size;

  return (
    <div className="dashboard">

      <h1 className="title">
        Student Management System
      </h1>

      <div className="cards">

        <div className="card">
          <h2>{students.length}</h2>
          <p>Total Students</p>
        </div>

        <div className="card">
          <h2>{totalGrades}</h2>
          <p>Total Grades</p>
        </div>

      </div>

      <div className="buttons">

        <button onClick={() => navigate("/students")}>
          View Students
        </button>

        <button onClick={() => navigate("/add-student")}>
          Add Student
        </button>

      </div>

    </div>
  );
}

export default Dashboard;


