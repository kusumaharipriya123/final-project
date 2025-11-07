import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "admin" && password === "1234") {
      navigate("/home");
    } else {
      alert("Invalid username or password!");
    }
  };

  return (
    <div style={styles.container}>
      <h1>Welcome to the Indian Constitution Portal 🇮🇳</h1>
      <p style={{ color: "gray" }}>Login to continue your learning journey</p>
      <form onSubmit={handleLogin} style={styles.form}>
        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={styles.input}
        />
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Login</button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "130px",
    fontFamily: "Arial",
  },
  form: {
    display: "inline-block",
    background: "#f9f9f9",
    padding: "30px 50px",
    borderRadius: "10px",
    boxShadow: "0 0 15px #aaa",
    marginTop: "20px",
  },
  input: {
    display: "block",
    width: "250px",
    padding: "10px",
    margin: "10px auto",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    backgroundColor: "#004aad",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "5px",
    cursor: "pointer",
  },
};
