// import { useState } from "react";
import { useNavigate } from "react-router-dom";
//import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";

function Received() {
  const navigate = useNavigate();
  const handleSubmit = () => {
    navigate("/Registration");
  };

  const location = useLocation();
  console.log("getLocation", location?.state);

  const { value, inputValue } = location.state || {};

























  // const onClick=(name)=>{
  // console.log('onClick',name)
  // }

  return (
    <div>
      <p>Get input:{value}</p>
      <p>Get Password:{inputValue}</p>

      <button onClick={() => handleSubmit()}>Nextpage</button>
    </div>
  );
}
export default Received;
