import React from "react";
import { useEffect } from "react";
import { USER } from "../App";
import { useNavigate } from "react-router-dom";
const Splash = () => {
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => {
      const data = JSON.parse(localStorage.getItem(USER));
      console.log("data", data);
      
      if (data) {
        navigate("/Dashboard");
      } else {
        navigate("/Login");
      }
    }, 1000);
  }, []);

  return <h1>Loading...</h1>;
};
export default Splash;
