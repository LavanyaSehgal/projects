import { useState, useEffect } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import NoteForm from "./components/NoteForm";
import NotesList from "./components/NotesList";
import Flashcard from "./components/Flashcard";
import Quiz from "./components/Quiz";

function App() {
  const [notes, setNotes] = useState([]);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    const savedNotes =
      JSON.parse(localStorage.getItem("notes")) || [];

    const savedStreak =
      JSON.parse(localStorage.getItem("streak")) || 0;

    setNotes(savedNotes);
    setStreak(savedStreak);
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "notes",
      JSON.stringify(notes)
    );
  }, [notes]);

  useEffect(() => {
    localStorage.setItem(
      "streak",
      JSON.stringify(streak)
    );
  }, [streak]);

  const addNote = (text) => {
    setNotes([...notes, text]);
    setStreak(streak + 1);
  };

  const deleteNote = (index) => {
    const updatedNotes = notes.filter(
      (_, i) => i !== index
    );
    setNotes(updatedNotes);
  };

  return (
    <div>
      <Navbar streak={streak} />

      <div className="container">
        <NoteForm addNote={addNote} />

        <NotesList
          notes={notes}
          deleteNote={deleteNote}
        />

        <Flashcard />

        <Quiz />
      </div>
    </div>
  );
}

export default App;
// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'
// import Student from './Student'

// function App() {
//   const [count, setCount] = useState(0)
//   const increment =()=>{
//     setCount(count+1)
//   }
//   const decrement=()=>{
//     setCount(count-1)
//   }
//   const reset=()=>{
//     setCount(0)
//   }

//   return (
//     <>
//   <h2>react counter application</h2>
//   <h2>Count: {count}</h2>
//   <button onClick={increment}>Increment</button>
//   <button onClick={decrement}>Decrement</button>
//   <button onClick={reset}>Reset</button>

    {/* <h2>Student information</h2>
    <Student name="Raj" course="B-Tech" marks="85%"></Student>
    <Student name="Ram" course="B-Tech" marks="80%"></Student>
    <Student name="Rajog" course="B-Tech" marks="95%"></Student> */}

       {/* <iframe src="https://www.youtube.com/embed/CVcjdrtBHJ4" allowFullScreen></iframe>
    <iframe src="https://www.youtube.com/embed/OMoU0Pfibc4?list=RDGMEMPipJmhsMq3GHGrfqf4WIqA&start_radio=1&rv=JWERWSHJlzo" allowFullScreen></iframe>\
    <audio controls>
      <source src="" type="audio/mp3/"></source>
    </audio>
    <video controls>
      <source src="" type="video/mp4/"></source>
    </video>
    <p>Welcome to my webpages of ABESEC</p>
    <p>Hello</p>
    <h2>CSE-13</h2>
    <img src="https://images.pexels.com/photos/37290569/pexels-photo-37290569.jpeg" width="500" height="500"></img><br></br>
    <button>Click Me</button> */}
    {/* <student/> */}
//     </>
//   )
// }

// export default App
