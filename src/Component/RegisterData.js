import React from "react";
//import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
function RegisterData(){

    const navigate= useNavigate();
    const handleSubmit=()=>{
        navigate('/Table')
};
     const location=useLocation();
    console.log(location?.state)
    const{inputValue1,inputValue2,inputValue3,inputValue4,inputValue5,inputValue6,inputValue7}=location.state||{}
    return(

         <div> 

                    <p>Firstname:{inputValue1}</p>
                    <p>lastname:{inputValue2}</p>
                    <p>Email:{inputValue3}</p>
                    <p>Roll no:{inputValue4}</p>
                    <p>Dob:{inputValue5}</p>
                    <p>Mobile.no:{inputValue6}</p>
                    <p>Course:{inputValue7}</p>


            <button onClick={handleSubmit}> Nextpage</button>
         </div>
         
    )
};
export default RegisterData;