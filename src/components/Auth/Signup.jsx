// src/components/Signup.jsx
import React, { useState } from "react";

import bcrypt from 'bcryptjs'

// SALT should be created ONE TIME upon sign up
const salt = bcrypt.genSaltSync(10)

function Signup({ users , setUsers }) {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("User");
  const [error, setError] = useState("");

   const handleSubmit = (e) => {
    e.preventDefault();

    const userExists = users.find(
        (u)=>u.username == username && u.role == role
    )
    if(userExists){
        alert("User already Exists");
    }
    else {
        const hashedpass =  bcrypt.hashSync(password, salt);
        const newUser = { username, hashedpass, role};
        // Append new user to the users array
        setUsers([...users, newUser]);
        console.log(newUser);
        // Clear form
        setUsername("");
        setPassword("");

        alert("User signed up successfully!");
    }
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: 20, width: 300, marginBottom: 20 }}>
      <h2>Signup</h2>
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
        <div style={{ marginTop: 10 }}>
          <label>Role:</label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="User">User</option>
            <option value="Admin">Admin</option>
          </select>
        </div>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button type="submit" style={{ marginTop: 10 }}>
          Signup
        </button>
      </form>
    </div>
  );
}

export default Signup;
