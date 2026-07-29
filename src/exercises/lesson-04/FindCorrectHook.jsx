// TOPIC: Choose the correct tool: useRef vs useState
// TASK: Make sure it updates the text *without* triggering a re-render
import { useState } from 'react';

export default function FindCorrectHook() {
  //let clickCount = 0; // ← incorrect implementation

  const [clickCount, setClickCount] = useState(0);

  function handleClick() {
    setClickCount((c) => c + 1);
  }

  return (
    <div>
      <h2>useRef vs useState Decision</h2>
      <button onClick={handleClick}>{clickCount} Clicks</button>
    </div>
  );
}

//Explanation:

//The problem: let clickCount = 0 resets to 0 every time the component re-renders —
// it doesn't remember its value. Two possible fixes, depending on what you need:
// useRef — keeps the value between renders, but changing it does not update the screen.
// Good for values you don't need to display (like a timer ID).
// useState — keeps the value between renders and updates the screen when it changes.
// Use this when you want the click count to actually show up and change.
// Since the button needs to display the click count, useState is the right choice here:
