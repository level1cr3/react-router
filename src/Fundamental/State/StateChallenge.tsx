import React, { useState } from "react";

const StateChallenge = () => {
  const [count, setCount] = useState(0);
  const [prevCount, setPrevCount] = useState(0);

  const handleClick = () => {
    setCount((prevCount) => {
      setPrevCount(prevCount);
      return prevCount + 1;
    });
  };
  //This uses the functional form of setCount, which is safer in concurrent React or with multiple rapid state updates.
  // This ensures prevCount is always in sync with the actual previous count.

  return (
    <>
      <h3>current count : {count}</h3>
      <h3>previous count : {prevCount}</h3>
      <button onClick={handleClick}>increment +</button>
    </>
  );
};

export default StateChallenge;

//   const handleClick = () => {
//     setPrevCount(count);
//     setCount(count + 1);
//   };

// ************ Why we shouldn't use above version even though it works.
// React State Update Timing: Why This Matters
// React batches state updates and schedules them for asynchronous rendering. This means:

// The variable count in your function may not reflect the latest value during the update.

// In concurrent or strict mode, React may re-render your component multiple times during development or suspense transitions, which can cause count to feel "stale."
