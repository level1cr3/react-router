import { count } from "console";
import React, { useActionState, useReducer, useState } from "react";

const State = () => {
  const [count, setCount] = useState(0);

  const age = 0; // changing this regular variable won't re-render the UI
  return (
    <>
      <div>
        <h1>Using useState hook</h1>
        <p>{count}</p>
        <button onClick={() => setCount(count + 1)}>Click me</button>
      </div>

      <div>
        <h1>regular variable</h1>
        <p>{age}</p>
        <button onClick={() => age + 1}>Click me</button>
      </div>
    </>
  );
};

// When working with array or objects in useState. when we set the new value it will completely override the old one.
// If we want to merge new value to array or object. It is common to use spread syntax to merge old value into a new object
const State2 = () => {
  const [state, setState] = useState({ count: 0, user: "bob" });

  const handleClick = () => {
    setState({
      ...state,
      count: state.count + 1,
    });
  };

  return (
    <>
      <p>{state.count}</p>

      <button onClick={handleClick}>+</button>
    </>
  );
};

// If the state management becomes complex. we may want to use useReducer() hook over useState()
// It is a bit more advanced but uses a pattern popularize by Redux. where we extract logic into a function and dispatch actions to update the state.
// There are third party library that deal with state management Zustand, Redux, Recoil, mobx.
// Recommendation keep it simple with useState() before reaching to third party library.

const initialState = { count: 0 };

const reducer = (state: { count: number }, action: { type: string }) => {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    default:
      throw new Error();
  }
};

const state3 = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <>
      Count :{state.count}
      <button onClick={() => dispatch({ type: "increment" })}>+</button>
      <button onClick={() => dispatch({ type: "decrement" })}>-</button>
    </>
  );
};

export default State;
