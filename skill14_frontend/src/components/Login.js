import { useState } from "react";
import axios from "axios";

function Login() {
  const [user, setUser] = useState({
    username: "",
    password: ""
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:9092/login", user);
      localStorage.setItem("userId", res.data.id);
      window.location.href = "/home";
    } catch (err) {
      alert("Invalid login");
    }
  };

  return (
    <div>
      <h2>Login</h2>

      <input
        name="username"
        placeholder="Enter username"
        onChange={handleChange}
      /><br/><br/>

      <input
        type="password"
        name="password"
        placeholder="Enter password"
        onChange={handleChange}
      /><br/><br/>

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;