import React, { useEffect, useState } from "react";

const Lifecycle = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Hello on update");
    return () => console.log("destroyed!");
  }, [count]);

  return (
    <>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
    </>
  );
};

export default Lifecycle;
