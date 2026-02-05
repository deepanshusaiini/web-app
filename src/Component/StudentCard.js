import React from "react";
function StudentCard( {student}) {
  const { name, email, course } = student.getProfile();//object destructing
  return (
    <div style={{ border: "1px solid gray", margin: 10, padding: 20 }}>
      <h3>{name}</h3>
      <p>Email:{email}</p>
      <p>Course:{course}</p>
    </div>
  );
}
export default StudentCard;
