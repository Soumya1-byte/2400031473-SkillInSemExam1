import React from "react";
import Welcome from "./Welcome";

function App() {
  const students = ["Deepak", "Soumya", "Aarav", "Priya"];

  return (
    <div>
      <h1>Student Dashboard</h1>
      {students.map((student, index) => (
        <Welcome key={index} name={student} />
      ))}
    </div>
  );
}

export default App;
