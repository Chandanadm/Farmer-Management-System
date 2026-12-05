import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const [form, setForm] = useState({
    username: "",
    password: ""
  });

  const navigate = useNavigate();

  const login = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/login",
        {
          username: form.username,
          password: form.password
        }
      );

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("farmerId", res.data.farmerId);

      if (res.data.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <div
      className="login-bg"
      style={{ backgroundImage: "url(/home-bg.jpg)" }}
    >
      <div className="login-card">

        <div className="login-logos">
          <img src="/cowlogo.jpeg" alt="Cow Logo" />
          <img src="/farmerlogo.webp" alt="Farmer Logo" />
        </div>

        <h2>Farmer Login</h2>
        <p className="subtitle">
          Government Smart Farmer Verification System
        </p>

        <div className="input-group">
          <span className="material-icons">person</span>
          <input
            placeholder="Username"
            value={form.username}
            onChange={(e) =>
              setForm({ ...form, username: e.target.value })
            }
          />
        </div>

        <div className="input-group">
          <span className="material-icons">lock</span>
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />
        </div>

        <button className="login-btn" onClick={login}>
          Sign In
        </button>

        <p className="footer-text">
          Don’t have an account?{" "}
          <span onClick={() => navigate("/register")}>
            Create New Account
          </span>
        </p>
      </div>
    </div>
  );
}
