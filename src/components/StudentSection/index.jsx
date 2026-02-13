import React from "react";
import "./main.css";

const StudentSection = ({ title, students, deleteUser }) => {
  return (
    <section className="student-section">
      <h2>{title}</h2>
      <div className="student-section-list">
        {students.map((student) => (
          <article key={student.name}>
            {student.name}-{student.group}{" "}
            <button onClick={() => deleteUser(student.name)}>Delete</button>
          </article>
        ))}
      </div>
    </section>
  );
};

export default StudentSection;
