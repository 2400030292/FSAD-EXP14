import { useState } from "react";
import axios from "axios";

function Login() {

  const [user, setUser] = useState({
    username: "",
    password: ""
  });

  const login = () => {
    axios.post("http://localhost:9092/login", user)
      .then(res => {
        if(res.data){
          localStorage.setItem("userId", res.data.id);
          alert("Login Success");
          window.location = "/home";
        } else {
          alert("Invalid Credentials");
        }
      })
      .catch(() => alert("Error"));
  };

  return (
    <div>
      <h2>Login</h2>

      <input placeholder="Username"
        onChange={e => setUser({...user, username: e.target.value})} />

      <br/><br/>

      <input placeholder="Password"
        type="password"
        onChange={e => setUser({...user, password: e.target.value})} />

      <br/><br/>

      <button onClick={login}>Login</button>

      <br/><br/>

      <a href="/register">Go to Register</a>
    </div>
  );
}

export default Login;