import { useState } from "react";

function Quiz() {
  const questions = [
    {
      q: "Which hook stores state?",
      a: "useState"
    },
    {
      q: "Which company created React?",
      a: "Meta"
    }
  ];

  const [current] = useState(
    questions[Math.floor(Math.random() * questions.length)]
  );

  return (
    <div className="card">
      <h2>Quick Quiz</h2>

      <p>{current.q}</p>

      <details>
        <summary>Show Answer</summary>
        <p>{current.a}</p>
      </details>
    </div>
  );
}

export default Quiz;