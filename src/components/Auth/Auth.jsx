import React, { useState } from "react";
import Signin from "./Signin";
import Signup from "./Signup";


function Auth({users , setUsers , setIsLoggedin , setLoggedInUsername , setIsAdmin}) {

  const [newUser, setNewUser] = useState(false);


  return (
    <div>
      {newUser ? <Signup users={users} setUsers={setUsers} /> : <Signin users = {users} setIsLoggedin = {setIsLoggedin} setIsAdmin = {setIsAdmin} setLoggedInUsername = {setLoggedInUsername} />}
      <h4>{newUser ? "Already have an account?" : "New User?"}</h4>
      <button onClick={() => setNewUser(!newUser)}>
        {newUser ? "Signin" : "Signup"}
      </button>
    </div>
  );
}

export default Auth;
