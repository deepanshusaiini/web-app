import React, { useState } from "react";
function Design() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="login-container">
      <div className="login-box">
        <div className='login-form'>
        <h1>Login</h1>
        <p>
          Doesn't have an account yet? <a>sign up</a>
        </p>

          <label>Email Address</label>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password </label>
          

          <input
            type="password"
            placeholder="Enter 6 character or more"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

        <button className="login-btn">LOGIN</button>

        <div className="or-divider">
          <hr className="line"></hr>
          <span ClassName="or-text">or login with </span>
          <hr className="line"></hr>
        </div>

          <div>
          <button className='google'>
            <img
              src="data:image/png;base64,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"
              alt=""
              style={{ height: "20px" }}
            ></img>
            Google
          </button>

          <button className="fb">
            <img
              src="data:image/png;base64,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"
              alt=""
              style={{ height: "20px" }}
            ></img>
            Facebook
          </button>
        </div>
       </div>
        <div className="right"></div>
      </div>
    </div>
  );
}
export default Design;
