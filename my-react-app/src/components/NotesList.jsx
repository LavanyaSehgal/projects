function NotesList({ notes, deleteNote }) {
  return (
    <div className="card">
      <h2>Your Notes</h2>

      {notes.length === 0 ? (
        <p>No notes added</p>
      ) : (
        notes.map((note, index) => (
          <div className="note" key={index}>
            <p>{note}</p>

            <button onClick={() => deleteNote(index)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default NotesList;