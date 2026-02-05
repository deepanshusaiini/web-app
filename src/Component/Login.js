import React, { useEffect, useState } from "react";
import { USER } from "../App";
import { data, Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
function Login() {
  
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [pass,setPass]=useState()
  const[match,setMatch]=useState()
  const [showpassword, setShowPassword]= useState();
  const [remember, setRemember] = useState('');
  // console.log("login page");
  const handleLogin = () => {
    // navigate("/Dashboard");
    // setIsLoggedIn(true);
    // setRemember(false)
  };
  

  // const saveData = () => {
  // useEffect(() => {
  //   if (remember) {
  //     localStorage.setItem(USER, JSON.stringify({ name, password }));
  //   } else {
  //     localStorage.removeItem(USER);
  //   }
  // }, [remember]);}
  // }

  useEffect(()=>{
    if(password !==''&& pass !==''){
      setMatch(password===pass)
    }else{
      setMatch(false)
    }
  },[password,pass])


  const onChangeValue = (e) => {
    const value = e.target.checked; //get value true or false
    console.log('value is ',value)
    setRemember(value);

    if(value){
      console.log("VALUE is true-", value);
      localStorage.setItem(USER, JSON.stringify({ value }));
    } 
    else {
      console.log("VALUE is false-", value);
      localStorage.removeItem(USER);
    }
 
    console.log("remember", remember);
  };

  return (
    <div className="form-container">
      <h1>Login</h1>

      <hr></hr>
      <div>
        <input
          onChange={(e) => setName(e.target.value)}
          className="input1"
          value={name}
          type="text"
          min-length='4'
          placeholder="username"
          required
        ></input>
        <br></br>
        <br></br>
        <br></br>
      </div>

      <div>
        <input
          onChange={(e) => setPassword(e.target.value)}
          value={password}
          required
          // type='password'
          type={showpassword?'text':'password'}
          className="input2"
          placeholder="password"
        ></input>
        <br></br>
        <br></br>
        <br></br>

        <input
          onChange={(e) => setPass(e.target.value)}
          value={pass}
          required
          type='pass'
          className="input2"
          placeholder="pass"
        ></input>
      </div>

       {/* Second idea  */}

             {/* {password === pass &&<p>Match Item</p>} 
       <br/>
      <button >Match Button</button>  */}
   

   {match&&<p> Password Match </p>}
      <br></br>
      
      <div>
        <button className="button2" onClick={handleLogin}>
          Login
        </button>
      </div>
      <br />

      {/* 
      <div className="div1">
        Not A Member?<font color=" blue">SignUp</font>
      </div> */}
 
      <div>
        <input type="checkbox" checked={remember} onChange={onChangeValue} />
        RememberMe
      </div>
      
     <br/>

 <button
onClick={()=>setShowPassword(!showpassword )}
>  
{showpassword?'Hidepassword':'showpassword'}

</button> 
      <div>


     

 </div> 

    </div>
  );
}
export default Login;


// const navigate = useNavigate();
// const handleSubmit = () => {
//   navigate("/Received", { state: { value, inputValue } });
//   if (value.trim() === "") {
//     alert("fill");
//   }
// };

// const location=useLocation();
// const handleSubmit = () => {
//   console.log({name,password});
// };

// const handleSubmit = async () => {
//   // e.preventDefault()

//   console.log({ name,password});
//   const url=('http://52.206.87.221/backend/web/api/userlogin')
//   await fetch(url, {
//     method: "POST",
//     mode: "no-cors",
//     RequestMode:'no-cors',
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({
//       "name":name,
//       "password":password,
//   }),
//   })
//     .then((res) => res.json())
//     .then((response) => {
//       console.log("register api response is-", response);

//     })
//     .catch((error) => {
//       console.log({ error });
//     });

// const handleLogin=()=>{
//   if(storedUser){
//     // if(name===storedUser.name && password==storedUser.password){
//       setIsLoggedIn(true);
//     // }else{
//       // alert('invalid')
//     // }
//   }else{
//     if(remember){
//       localStorage.setItem('rememberedUser',JSON.stringify({name,password}))
//     }
//     setIsLoggedIn(true)
//   }
// { <div>
//     <button
//     className="button1"
//     onClick={() => setShowPassword(!showPassword)}
//   >
//     {showPassword ? "HidePassword" : "showPassword"}
//   </button>
// </div> }

