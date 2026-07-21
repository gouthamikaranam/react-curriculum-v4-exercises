// src/exercises/lesson-03/BugMutatedState.jsx

/*
  BUG #2 — State Issue

  This component displays a count and updates it when the button is clicked.
  However, the way the count is being changed causes the component to behave
  incorrectly.
*/

import { useState } from 'react';
export default function BugMutatedState() {
  let [count, setCount] = useState(0);

  function handleAdd() {
    setCount((prevCount) => prevCount + 1);
  }

  return (
    <div>
      <p>Bug 2 Count: {count}</p>
      <button onClick={handleAdd}>Add 1</button>
    </div>
  );
}

// Explanation:
// It was mutating count directly with count++, which isn't a good practice.
// React state should be treated as read-only. It worked here, but it's
// bad practice and would actually break with object/array state, since
// React wouldn't detect the change.
//
// Fix: use setCount(prev => prev + 1) so React computes the next value
// from the real latest state instead of me changing it by hand.
