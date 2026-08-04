// TOPIC: StrictMode Effects and Cleanup
// TASK: Notice how the count increments incorrectly based on the `setInterval` logic. Fix the useEffect so that the counter increments correctly.

import { useEffect, useState } from 'react';

export default function BugStrictMode() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setCount((c) => c + 1);
    }, 1000);

    return () => clearInterval(id);
  }, []);

  return (
    <div>
      <h2>StrictMode Timer Bug</h2>
      <p>Count: {count}</p>
    </div>
  );
}

// Write your explanation of how StrictMode helps us catch this bug

//Fix: return a cleanup function that clears the interval

//Explanation:
//The bug: the timer starts with setInterval, but it's never stopped with clearInterval.
// Normally this fails silently — you just don't notice the leak.
// But in StrictMode, React runs the effect twice on purpose (setup → cleanup → setup) to
// catch bugs like this.
// Since there's no cleanup, two timers end up running at once,
// so the count goes up by 2 every second instead of 1.
