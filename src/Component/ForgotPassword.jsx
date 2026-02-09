import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./auth.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email) return;
    // Mock: pretend we sent reset link
    setSent(true);
  }

  return (
    <div className="auth-card">
      <h2>Reset Password</h2>
      {sent ? (
        <div className="auth-info">If an account exists, a reset link was sent to {email}.</div>
      ) : (
        <form onSubmit={handleSubmit} className="auth-form">
          <label>
            Email
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
          </label>
          <button type="submit" className="auth-btn">Send Reset Link</button>
        </form>
      )}

      <div className="auth-links">
        <Link to="/login">Back to login</Link>
      </div>
    </div>
  );
}

export default ForgotPassword;
