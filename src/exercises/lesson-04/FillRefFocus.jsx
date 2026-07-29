// TOPIC: Correct useRef usage to control DOM elements
// TASK: Implement focusing an input field when the button is clicked.
import { useRef } from 'react';

export default function FillRefFocus() {
  const inputRef = useRef();

  function focusInput() {
    inputRef.current.focus();
  }

  return (
    <div>
      <h2>useRef: Focusing an Input</h2>

      <input ref={inputRef} type="text" placeholder="Type here..." />

      <button onClick={focusInput}>Focus Input</button>
    </div>
  );
}

//explanation:
//The idea: useRef can point directly to a DOM element,
// so you can control it (like .focus()) without state or re-renders.
// Steps:
// Create a ref: const inputRef = useRef(null);
// Attach it to the input: <input ref={inputRef} />
// Use it in the click handler: inputRef.current.focus();
