import React, { useState } from "react";

const login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  return(
    <div>
        <div>
            <h2></h2>
            <form>
                <input type="email" placeholder= "Email" required/>
                <input type="password" placeholder= "Password" required/>
                <button>Login</button>
            </form>
        </div>
    </div>
  )
  
};

export default login;
