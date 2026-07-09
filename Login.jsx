import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate();

  const [login, setLogin] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setLogin({
      ...login,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = () => {

    const data = JSON.parse(localStorage.getItem("register"));

    if (
      data &&
      data.email === login.email &&
      data.password === login.password
    ) {
      localStorage.setItem("user", "true");
      alert("Login Successful");
      navigate("/home");
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div>

      <h1>Login</h1>

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="password"
        name="password"
        placeholder="Enter Password"
        onChange={handleChange}
      />

      <br /><br />

      <button onClick={handleLogin}>Login</button>

      <br /><br />

      <Link to="/register">Create Account</Link>

    </div>
  );
};

export default Login;