const ConditionalRendering = (count: number) => {
  if (count > 5) {
    return <h1>Count is greater then 5.</h1>;
  } else {
    return <h1>Count is less then 5.</h1>;
  }
};
// when based on state or prop you have to render to completely different UI

// But what if they share some common container code like in case of card. How will we conditionally render inside the jsx.
// we cannot use if statement in js expression
const ConditionalRendering2 = (count: number) => {
  return (
    <article>
      <nav>Navbar</nav>
      {count % 2 === 0 ? <h1>Count is even</h1> : <h1>Count is odd</h1>}
    </article>
  );
};
// react will re-render whenever prop value changes

// what if we don't need second value in ternary operator
// though we need to be careful with below statement because js treats 0 or "" as a falsy value.
const ConditionalRendering3 = (count: number) => {
  return (
    <article>
      <nav>Navbar</nav>
      {count % 2 === 0 && <h1>Count is even</h1>}
    </article>
  );
};

// because js treats 0 or "" as a falsy value. many dev use below syntax
const ConditionalRendering4 = (count: number) => {
  return (
    <article>
      <nav>Navbar</nav>
      {count % 2 === 0 ? <h1>Count is even</h1> : null}
    </article>
  );
};
