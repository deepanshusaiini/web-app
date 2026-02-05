import React,{useState} from "react";
import { useNavigate } from "react-router-dom";

function FacebookLogin(){
    const[email,setEmail]=useState('');
    const[password,setPassword]=useState('');

    const navigate=useNavigate()
    
    const handleSubmit=()=>{
        navigate('/FacebookSignUp',{state:{email,password}})
    }

    const handleChange=()=>{
        navigate('/FindAccount',{state:{email,password}})
    }

    const handleNext=()=>{
        navigate('/FbHomePage',{state:{email,password}})
    }
    
    return(
        <div className='fb-container'>
            <div className='fb-left'>
            <h1>facebook</h1>
             <p>facebook helps you connect and share with the people in your life.</p>

                <div className='fb-right'>
                <div className='login-box'>

                 <input type='email'
                 value={email}
                 placeholder='Email address or phone number'
                 onChange={(e)=>setEmail(e.target.value)}
                 ></input>
                

                 <input type='password'
                 value={password}
                 placeholder='password'
                 onChange={(e)=>setPassword(e.target.value)}
                 ></input>

                 <button className="login-btn" onClick={handleNext} >Log in</button>


                 <a className="forgot" onClick={handleChange}>Forgotten password?</a>

                 <hr></hr>

                  <button className="create-account" onClick={handleSubmit}>Create new account</button>
                  </div>
                <p className='create-page'>
               <a>Create a Page </a>for a celebrity,brand or business.
               </p>
            </div>
            </div>
            </div>
    )
}
export default FacebookLogin;
