import StudentCard from "../components/StudentCard";

function Students({ students, deleteStudent }) {
  return (
    <div>
      <h1>All Students</h1>

      {students.map((student) => (
        <StudentCard
          key={student.id}
          student={student}
          deleteStudent={deleteStudent}
        />
      ))}
    </div>
  );
}
export default Students;
