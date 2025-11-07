import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={styles.navbar}>
      <h2>🇮🇳 Indian Constitution Portal</h2>
      <div style={styles.links}>
        <Link to="/home" style={styles.link}>Home</Link>
        <Link to="/about" style={styles.link}>About</Link>
        <Link to="/articles" style={styles.link}>Articles</Link>
        <Link to="/test" style={styles.link}>Test</Link>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    backgroundColor: "#002147",
    color: "white",
    padding: "18px 40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontFamily: "Arial",
  },
  links: {
    display: "flex",
    gap: "40px",
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "18px",
    fontWeight: "bold",
  },
};
