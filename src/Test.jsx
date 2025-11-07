import React, { useState } from "react";

export default function Test() {
  const questions = [
    {
      q: "When was the Constitution of India adopted?",
      options: ["1947", "1948", "1949", "1950"],
      answer: "1949",
    },
    {
      q: "Who is known as the Father of the Indian Constitution?",
      options: ["Jawaharlal Nehru", "B.R. Ambedkar", "Mahatma Gandhi", "Sardar Patel"],
      answer: "B.R. Ambedkar",
    },
    {
      q: "What is the Preamble of the Constitution about?",
      options: [
        "Judicial system",
        "Basic structure of governance",
        "Fundamental Duties",
        "Fundamental Rights",
      ],
      answer: "Basic structure of governance",
    },
  ];

  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  const handleChange = (qIndex, value) => {
    setAnswers({ ...answers, [qIndex]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let total = 0;
    questions.forEach((q, i) => {
      if (answers[i] === q.answer) total++;
    });
    setScore(total);
  };

  return (
    <div style={styles.container}>
      <h1>🧠 Constitution Quiz</h1>
      {!score && (
        <form onSubmit={handleSubmit}>
          {questions.map((q, index) => (
            <div key={index} style={styles.question}>
              <p><strong>{q.q}</strong></p>
              {q.options.map((opt, i) => (
                <label key={i} style={styles.option}>
                  <input
                    type="radio"
                    name={`q${index}`}
                    value={opt}
                    onChange={() => handleChange(index, opt)}
                  />{" "}
                  {opt}
                </label>
              ))}
            </div>
          ))}
          <button type="submit" style={styles.button}>Submit Test</button>
        </form>
      )}
      {score !== null && <h2>Your Score: {score} / {questions.length}</h2>}
    </div>
  );
}

const styles = {
  container: { margin: "50px", fontFamily: "Arial" },
  question: { marginBottom: "25px" },
  option: { display: "block", marginBottom: "6px" },
  button: {
    backgroundColor: "#28a745",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "5px",
    cursor: "pointer",
  },
};
