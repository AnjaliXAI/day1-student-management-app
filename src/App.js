import React, { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  // simulate API call
  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  const registerLearner = (newStudent) => {
    setStudents((prev) => [...prev, newStudent]);
  };

  const handleDelete = (index) => {
    setStudents((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="app-container">
      <h1>Student Management App</h1>

      {/* Student Form */}
      <StudentForm onRegister={registerLearner} />

      {/* Student Count Button */}
      <button className="count-btn">
        Total Students: {students.length}
      </button>

      {/* Student Table */}
      {loading ? (
        <p>Loading students...</p>
      ) : (
        <StudentList students={students} onDelete={handleDelete} />
      )}
    </div>
  );
}

export default App;
