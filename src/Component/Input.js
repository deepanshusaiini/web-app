// import React, { useState } from "react";
function Input({ value,onChange }) {
  //const [name, setName] = useState('');
   
  return (
    <div>
      <input
        type="text"
        placeholder="Enter Your Name"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />

    </div>
  );
}
export default Input;
