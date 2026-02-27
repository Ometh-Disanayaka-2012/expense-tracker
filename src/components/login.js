import React from "react";
import { loginWithGoogle } from "../utils/auth";

export default function Login({ setUser }) {
  const handleLogin = async () => {
    try {
      const user = await loginWithGoogle();
      setUser(user); // save user in App state
    } catch (err) {
      console.error("Login failed", err);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: 50 }}>
      <h2>Welcome to Expense Tracker</h2>
      <button onClick={handleLogin} style={{
        padding: "10px 20px",
        fontSize: 16,
        backgroundColor: "#4285F4",
        color: "white",
        border: "none",
        borderRadius: 5,
        cursor: "pointer"
      }}>
        Login with Google
      </button>
    </div>
  );
}