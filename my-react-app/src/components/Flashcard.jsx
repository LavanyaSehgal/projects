import { useState } from "react";

function Flashcard() {
  const cards = [
    {
      question: "What is React?",
      answer: "A JavaScript library for UI"
    },
    {
      question: "What is useState?",
      answer: "A React Hook for state management"
    },
    {
      question: "What is JSX?",
      answer: "HTML-like syntax inside JavaScript"
    }
  ];

  const [index, setIndex] = useState(0);
  const [show, setShow] = useState(false);

  return (
    <div className="card">
      <h2>Flashcards</h2>

      <div className="flashcard">
        <h3>
          {show
            ? cards[index].answer
            : cards[index].question}
        </h3>
      </div>

      <button onClick={() => setShow(!show)}>
        Flip Card
      </button>

      <button
        onClick={() =>
          setIndex((index + 1) % cards.length)
        }
      >
        Next
      </button>
    </div>
  );
}

export default Flashcard;