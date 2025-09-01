// src/components/Signin.jsx
import React, { useState } from "react";
import bcrypt from "bcryptjs";

const salt = bcrypt.genSaltSync(10) ;

function Signin({ users , setIsLoggedin , setLoggedInUsername , setIsAdmin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  console.log(users)

  const handleSubmit = (e) => {
    e.preventDefault();

    // Find user by username first
    
    const user = users.find((u) => u.username === username);
    
    if (!user) {
      alert("User not found");
      return;
    }

    // Check password using bcrypt
    const isPasswordCorrect = bcrypt.compareSync(password, user.hashedpass);

    if (isPasswordCorrect) {
      setIsLoggedin(true);
      setLoggedInUsername(user.username);
      if(user.role == 'Admin')setIsAdmin(true);
      if(user.role == 'User')setIsAdmin(false);
      alert(`Welcome ${user.username}! Role: ${user.role}`);
    } else {
      alert("Incorrect password");
    }

    setUsername("");
    setPassword("");
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: 20, width: 300 }}>
      <h2>Signin</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Username:</label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div style={{ marginTop: 10 }}>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button type="submit" style={{ marginTop: 10 }}>
          Signin
        </button>
      </form>
    </div>
  );
}

export default Signin;
