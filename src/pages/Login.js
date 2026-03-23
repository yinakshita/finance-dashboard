import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/login.css";

export default function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {

    e.preventDefault();

    if (email && password) {

      navigate("/dashboard");

    }

  };

  return (

    <>

      <Navbar />

      <div className="login-bg">

        <div className="login-card">

          <h2 className="login-title">

            Welcome Back

          </h2>

          <p className="text-center mb-4">

            Login to your finance dashboard

          </p>

          <form onSubmit={handleSubmit}>

            <input
              className="login-input"
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              className="login-input"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              className="login-btn"
              type="submit"
            >

              Login

            </button>

          </form>

          <p className="text-center mt-3">

            Don't have an account?

            <span style={{cursor:"pointer",color:"#007bff",marginLeft:"5px"}}>

              Sign up

            </span>

          </p>

        </div>

      </div>

    </>

  );

}
