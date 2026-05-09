import { Link } from "react-router-dom";

function StudentCard({ student, deleteStudent }) {
  return (
    <div className="card">
      <h3>{student.name}</h3>
      <p>Age: {student.age}</p>
      <p>Grade: {student.grade}</p>
      <p>Status: {student.status}</p>

      <Link to={`/student/${student.id}`}>
        <button className="view-btn">View Details</button>
      </Link>

      <button onClick={() => deleteStudent(student.id)} className="delete-btn">
        Delete
      </button>
    </div>
  );
}

export default StudentCard;