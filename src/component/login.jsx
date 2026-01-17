import React, { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  return (
    <div className="login-container">
      <form className="login-box">
        <h2 className="login-header">Login</h2>
        <div className="input-wrapper">
          <input label="Email" type="email" placeholder="Email" required />
        </div>

        <div className="input-wrapper">
          <input label="Password" type="password" placeholder="Password" required />
        </div>

        <button className="login-btn">Login</button>
      </form>
    </div>
    
  );
};

export default Login;
