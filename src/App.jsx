//import { useState } from 'react';
// import reactLogo from './assets/react.svg';
// import viteLogo from './assets/vite.svg';
// import heroImg from './assets/hero.png';
import './App.css';

function App({ states }) {
  console.log(states);
  return (
    <div className="center">
      <ul>
        {states.map((note) => (
          <li key={note.id}>
            {note.content} <strong>{note.important ? 'important' : ''}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
