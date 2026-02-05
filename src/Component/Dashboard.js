// Dashboard.js
import React from "react";
import { useNavigate } from "react-router-dom";
import { USER } from "../App";

  function Dashboard() {
  const navigate = useNavigate();

  const handleLogOut = () => {
    // localStorage.removeItem(USER);
    navigate("/");
  };

  return (
    <div>
      <h2>Welcome to the Dashboard!</h2>
      <button onClick={handleLogOut}>Logout</button>
    </div>
  );
}

export default Dashboard;
