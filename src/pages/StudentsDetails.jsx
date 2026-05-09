import { useParams } from "react-router-dom";

function StudentsDetails({ students }) {
  const { id } = useParams();

  const student = students.find((s) => s.id.toString() === id);

  if (!student) {
    return <h2>Student not found</h2>;
  }

  return (
    <div>
      <h1>Student Details</h1>

      <p>Student ID: {student.id}</p>
      <p>Student Name: {student.name}</p>
      <p>Student Age: {student.age}</p>
      <p>Student Grade: {student.grade}</p>
      <p>Student Status: {student.status}</p>
    </div>
  );
}

export default StudentsDetails;