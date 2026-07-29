// TOPIC: Event Bubbling & Stopping Propagation
// TASK: Ensure only the inner button's action triggers an alert when the button is pushed

export default function BugEventPropagation() {
  function handleOuterClick() {
    alert("RED BOX CLICKED ❌ Don't show me!");
  }

  function handleInnerClick(event) {
    alert('Button Clicked ✅');
    event.stopPropagation();
  }

  return (
    <>
      <h2>Stopping Event Propagation</h2>
      <div
        style={{ padding: 20, border: '2px solid red' }}
        onClick={handleOuterClick}
      >
        <button onClick={handleInnerClick}>Click inner button</button>
      </div>
    </>
  );
}

// The problem: Clicking the button also triggers the outer div's click,
// because clicks "bubble up" from child to parent by default.
// So both alerts show up.
// Fix: Call event.stopPropagation() inside the inner click handler —
// it stops the click from bubbling up, so only the button's alert fires.
