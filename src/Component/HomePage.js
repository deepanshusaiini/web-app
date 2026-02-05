import React, { useState } from "react";
import Input from "./Input";
import { Label } from "./label";
import { Buttonsignin } from "../assets/ButtonSignin";
function HomePage() {
  const [input, setInput] = useState("");
  const [password, setPassword] = useState("");
  //  const [name,setName]=useState('')

  // const items=[type='text',
  //   placehoder='Name',
  //   value={name}]

  return (
    <div className="screen">
      <div className="left-side">
        <span className="cube">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyuTIb8BS7fdEayZ5sE9S40847WbaMajLjVg&s"
            style={{
              height: "30px"
            }}
          ></img>
          CubeFactory
        </span>

        <h2 className="title">Welcome back</h2>
        <p className="subtitle">Please enter your details</p>

        <button className="first-btn">
          {" "}
          <img
            src="https://img.icons8.com/?size=48&id=17949&format=png"
            className="logo"
          />
          Sign in with Google
        </button>
        <br></br>

        <Buttonsignin
        backgroundColor='yellow'
          value="Submit"
          color="blue"
          onClick={() => alert("Submit Clicked")}
        />
        <Buttonsignin
          backgroundColor='White'
          value="Cancel"
          color="red"
          onClick={() => alert("Cancel Clicked")}
        />
        <Buttonsignin
          value="Confirm"
          color="green"
          onClick={() => alert("Confirm Clicked")}
        />


      <div className='or-divider'>
        <hr className='line'></hr>
        <span className='or-text'>or</span>
        <hr className='line'></hr>
      </div>






        <div className="input-container">
          {/* <label>Email address</label> */}
          <Label value={"Email address"}></Label>
          {/* <input
            className="input-box"
            type="email"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          /> */}

          <Input value={input} onChange={(e) => setInput(e)} />
        </div>

        <div className="input-container">
          <Label value={"Password"}></Label>
          {/* <label>Password</label> */}
          {/* <input
            className="input-box"
            type="text"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          ></input> */}

          <Input value={password} onChange={(e) => setPassword(e)} />
          <br></br>
        </div>

        <Input />

        {/* <Input props={items}/> */}

        <div className="options">
          <div className="remember">
            <input type="checkbox"  />
            <label>Remember for 30 days</label>
          </div>

          <a className="forgot">Forgot password? </a>
        </div>

        <button className="signin-btn">signup</button>

        <p className="sign-up">
          Don't have an account?
          <a>sign up</a>
        </p>
      </div>
      {/* </div> */}

      <div className="right-side">
        <div className="overlay">
          <h1>Bring your ideas to life.</h1>
          <p>
            Sign up for free and enjoy acccess to all features for 30 days.No
            credit card required.
          </p>
        </div>
      </div>
    </div>
    // <div className="splitScreen">
    //     <div className="left-side"></div>
    //     <div className='right-side'></div>
    // </div>
  );
}
export default HomePage;
