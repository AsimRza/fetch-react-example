import React from "react";
import "./main.css";
import { Form } from "./form";
import StudentSection from "./components/StudentSection";
import FetchExample from "./FetchExample";

function App() {
  const [students, setStudents] = React.useState([]);

  const deleteUser = (name) => {
    setStudents((prev) => prev.filter((student) => student.name !== name));
  };

  const groupAStudents = students.filter((student) => student.group === "A");
  const groupBStudents = students.filter((student) => student.group === "B");

  return (
    <>
      <div className="container">
        <Form setStudents={setStudents} />

        <main className="student-list">
          <StudentSection
            title="All"
            students={students}
            deleteUser={deleteUser}
          />

          <StudentSection
            title="Group A"
            students={groupAStudents}
            deleteUser={deleteUser}
          />

          <StudentSection
            title="Group B"
            students={groupBStudents}
            deleteUser={deleteUser}
          />
        </main>

        <FetchExample />
      </div>
    </>
  );
}

export default App;
