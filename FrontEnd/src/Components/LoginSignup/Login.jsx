import React, { useState } from "react";
import "./Login.css";
import Signup from "./Signup";
import axios from "axios";

import logo from "../Assets/logo.png";
import eyeOpen from "../Assets/eyeopen.png";
import eyeClosed from "../Assets/eyeclose.png";

function Login() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSignup, setIsSignup] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [message, setMessage] = useState("");
  const [msgType, setMsgType] = useState("");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordPattern =
    /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,50}$/;

  const isEmailValid = emailPattern.test(email);
  const isPasswordValid = passwordPattern.test(password);
  const isFormValid = isEmailValid && isPasswordValid;

  const autoHideMessage = () => {
    setTimeout(() => {
      setMessage("");
      setMsgType("");
    }, 3000);
  };

  const handleLogin = async () => {
    setMessage("");
    setMsgType("");
    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/login",
        { email, password },
        { headers: { "Content-Type": "application/json" } }
      );
      setMsgType("success");
      setMessage(res.data.message || `Login successful. Welcome, ${res.data.name}`);

      // Clear fields after success
      setEmail("");
      setPassword("");

      autoHideMessage();
    } catch (err) {
      setMsgType("error");
      setMessage(err.response?.data?.detail || "Login failed. Please check your credentials.");
      autoHideMessage();
    }
  };

  return (
    <div className="container">
      {!isOpen && (
        <div className="collapsed-view">
          <img src={logo} alt="Logo" className="logo" />
          <span className="arrow" onClick={() => setIsOpen(true)}>›</span>
        </div>
      )}

      {isOpen && (
        <>
          {!isSignup ? (
            <div className="panel-card">
              <div className="panel-header">
                <img src={logo} alt="Logo" className="logo" />
                <span className="close" onClick={() => setIsOpen(false)}>✖</span>
              </div>

              <h2 className="title">Login</h2>

              <div className="form-group">
                <label className="input-label">Email</label>
                <input
                  type="email"
                  className="input"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {!email || isEmailValid ? null : (
                  <p className="hint">Enter a valid email address</p>
                )}
              </div>

              <div className="form-group">
                <label className="input-label">Password</label>
                <div className="password-container">
                  <input
                    type={showPassword ? "text" : "password"}
                    className="input password-input"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <img
                    src={showPassword ? eyeOpen : eyeClosed}
                    alt="toggle"
                    className="eye-icon"
                    onClick={() => setShowPassword((v) => !v)}
                  />
                </div>
                {!password || isPasswordValid ? null : (
                  <p className="hint">
                    8–50 chars, 1 uppercase, 1 number & 1 special char
                  </p>
                )}
              </div>

              <div className="panel-footer">
                <button
                  className="primary-btn"
                  disabled={!isFormValid}
                  onClick={handleLogin}
                >
                  Login
                </button>

                <p className="switch-text">
                  Don&apos;t have an account?{" "}
                  <span className="switch-link" onClick={() => setIsSignup(true)}>
                    Signup
                  </span>
                </p>
              </div>

              {message && (
                <p className={msgType === "success" ? "success-text" : "error-text"}>
                  {message}
                </p>
              )}
            </div>
          ) : (
            <Signup setIsSignup={setIsSignup} onClose={() => setIsOpen(false)} />
          )}
        </>
      )}
    </div>
  );
}

export default Login;
