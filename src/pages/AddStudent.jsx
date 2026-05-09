import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddStudent({ addStudent }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    grade: "",
    status: "Active",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.age || !formData.grade) {
      alert("Please fill all fields");
      return;
    }

    addStudent({
      ...formData,
      id: Date.now(),
    });

    navigate("/students");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Student Name"
        onChange={handleChange}
      />

      <input
        type="number"
        name="age"
        placeholder="Age"
        onChange={handleChange}
      />

      <select name="grade" onChange={handleChange}>
        <option value="">Select Grade</option>
        <option value="A">A</option>
        <option value="B">B</option>
      </select>

      <select name="status" onChange={handleChange}>
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
      </select>

      <button type="submit" className="add-btn">
        Add Student
      </button>
    </form>
  );
}

export default AddStudent;