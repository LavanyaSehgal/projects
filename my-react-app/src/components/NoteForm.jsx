import { useState } from "react";

function NoteForm({ addNote }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text) return;

    addNote(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <h2>Add Study Note</h2>

      <textarea
        rows="4"
        placeholder="Write your notes..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      ></textarea>

      <button>Add Note</button>
    </form>
  );
}

export default NoteForm;