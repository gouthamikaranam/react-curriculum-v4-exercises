// src/exercises/lesson-03/BugProps.jsx

import { useState } from 'react';

/*
  BUG #3 — Props Not Updating

  This component displays a message based on a prop and includes
  a button that should change that message.

  Right now, the message is being stored in a way that React does not track,
  so the UI does not update when the value changes.

  Use the commented "Explanation" section at the bottom of this lesson's components.
*/

export default function BugProps({ name = 'friend' }) {
  const [message, setMessage] = useState('Hello, ' + name);

  function handleChange() {
    let newMessage = 'Hi, ' + name + '!';
    setMessage(newMessage);
  }

  return (
    <div>
      <p>{message}</p>
      <button onClick={handleChange}>Change Greeting</button>
    </div>
  );
}

// Explanation:
// message is being tracked as variable that is not tracked by React.
// React tracks by useState, so, I converted the message to state message
// and update the message with using setMessage.
