import React from "react";

export default function Home() {
  return (
    <div style={styles.container}>
      <h1> Welcome to the Indian Constitution Portal</h1>
      <p style={styles.text}>
        The Constitution of India is the world’s largest written constitution,
        which lays the foundation for justice, liberty, equality, and fraternity.
        It reflects the dreams of India’s founding fathers and ensures the rights
        and duties of every citizen.
      </p>
      <p style={styles.text}>
        Here you can learn about the Constitution’s structure, its articles,
        important amendments, and test your knowledge through quizzes.
      </p>
    </div>
  );
}

const styles = {
  container: {
    margin: "50px",
    textAlign: "center",
    fontFamily: "Arial",
  },
  text: {
    lineHeight: "1.8",
    fontSize: "18px",
    margin: "15px 0",
  },
};
