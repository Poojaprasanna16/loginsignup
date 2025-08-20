import React, { useState } from "react";
import "./Signup.css";
import axios from "axios";

import logo from "../Assets/logo.png";
import eyeOpen from "../Assets/eyeopen.png";
import eyeClosed from "../Assets/eyeclose.png";

function Signup({ setIsSignup, onClose }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPwd1, setShowPwd1] = useState(false);
  const [showPwd2, setShowPwd2] = useState(false);

  const [message, setMessage] = useState("");
  const [msgType, setMsgType] = useState("");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordPattern =
    /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,50}$/;

  const isEmailValid = emailPattern.test(email);
  const isPasswordValid = passwordPattern.test(password);
  const doPasswordsMatch = password === confirmPassword;

  const isFormComplete = !!(name && email && password && confirmPassword);
  const isFormValid = isFormComplete && isEmailValid && isPasswordValid && doPasswordsMatch;

  const autoHideMessage = () => {
    setTimeout(() => {
      setMessage("");
      setMsgType("");
    }, 3000);
  };

  const handleSignup = async () => {
    setMessage("");
    setMsgType("");
    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/signup",
        { name, email, password },
        { headers: { "Content-Type": "application/json" } }
      );
      setMsgType("success");
      setMessage(res.data.message || `Signup successful. Welcome, ${res.data.name}`);

      // Clear all fields after success
      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");

      autoHideMessage();
    } catch (err) {
      setMsgType("error");
      setMessage(err.response?.data?.detail || "Signup failed. Please try again.");
      autoHideMessage();
    }
  };

  return (
    <div className="panel-card">
      <div className="panel-header">
        <img src={logo} alt="Logo" className="logo" />
        <span className="close" onClick={onClose}>✖</span>
      </div>

      <h2 className="title">Signup</h2>

      <div className="form-group">
        <label className="input-label">Name</label>
        <input
          type="text"
          className="input"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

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
            type={showPwd1 ? "text" : "password"}
            className="input password-input"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <img
            src={showPwd1 ? eyeOpen : eyeClosed}
            alt="toggle"
            className="eye-icon"
            onClick={() => setShowPwd1((v) => !v)}
          />
        </div>
        {!password || isPasswordValid ? null : (
          <p className="hint">
            8–50 chars, 1 uppercase, 1 number & 1 special char
          </p>
        )}
      </div>

      <div className="form-group">
        <label className="input-label">Confirm Password</label>
        <div className="password-container">
          <input
            type={showPwd2 ? "text" : "password"}
            className="input password-input"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <img
            src={showPwd2 ? eyeOpen : eyeClosed}
            alt="toggle"
            className="eye-icon"
            onClick={() => setShowPwd2((v) => !v)}
          />
        </div>
        {!confirmPassword || doPasswordsMatch ? null : (
          <p className="hint">Passwords do not match</p>
        )}
      </div>

      <div className="panel-footer">
        <button
          className="primary-btn"
          disabled={!isFormValid}
          onClick={handleSignup}
        >
          Signup
        </button>

        <p className="switch-text">
          Already have an account?{" "}
          <span className="switch-link" onClick={() => setIsSignup(false)}>
            Login
          </span>
        </p>
      </div>

      {message && (
        <p className={msgType === "success" ? "success-text" : "error-text"}>
          {message}
        </p>
      )}
    </div>
  );
}

export default Signup;
