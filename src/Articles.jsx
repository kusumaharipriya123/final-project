import React from "react";

export default function Articles() {
  const articles = [
    { id: 1, title: "Article 14", desc: "Equality before law for all citizens." },
    { id: 2, title: "Article 19", desc: "Freedom of speech and expression." },
    { id: 3, title: "Article 21", desc: "Protection of life and personal liberty." },
    { id: 4, title: "Article 32", desc: "Right to constitutional remedies." },
    { id: 5, title: "Article 370", desc: "Special status to Jammu & Kashmir (now repealed)." },
  ];

  return (
    <div style={styles.container}>
      <h1>Important Articles of the Indian Constitution</h1>
      <ul style={styles.list}>
        {articles.map((a) => (
          <li key={a.id} style={styles.article}>
            <strong>{a.title}</strong> — {a.desc}
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: { margin: "40px", fontFamily: "Arial" },
  list: { marginTop: "20px", listStyle: "none" },
  article: { marginBottom: "12px", fontSize: "18px" },
};
