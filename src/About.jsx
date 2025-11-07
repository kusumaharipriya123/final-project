import React from "react";

export default function About() {
  return (
    <div style={styles.container}>
      <h1>About the Indian Constitution</h1>
      <p style={styles.text}>
        The Constitution of India was adopted on 26 November 1949 and came into
        force on 26 January 1950. It provides the framework that defines
        political principles, procedures, powers, and duties of government
        institutions, and sets out fundamental rights, directive principles,
        and duties of citizens.
      </p>
      <p style={styles.text}>
        Dr. B. R. Ambedkar, known as the “Father of the Indian Constitution,”
        played a pivotal role as the Chairman of the Drafting Committee.
      </p>
      <p style={styles.text}>
        The Constitution declares India a sovereign, socialist, secular, and
        democratic republic. It ensures justice, liberty, equality, and promotes
        fraternity among all citizens.
      </p>
    </div>
  );
}

const styles = {
  container: {
    margin: "40px",
    fontFamily: "Arial",
    lineHeight: "1.8",
  },
  text: {
    marginBottom: "15px",
  },
};
