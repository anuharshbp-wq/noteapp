import { useState } from "react";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");

  function addNote() {
    if (text.trim() === "") return;

    setNotes([...notes, text]);
    setText("");
  }

  function deleteNote(index) {
    const newNotes = notes.filter((_, i) => i !== index);
    setNotes(newNotes);
  }

  return (
    <div className="container">
      <h1>Notes App</h1>

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter note"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button onClick={addNote}>Add</button>
      </div>

      <div className="notes">
        {notes.map((note, index) => (
          <div className="note" key={index}>
            <p>{note}</p>

            <button onClick={() => deleteNote(index)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;