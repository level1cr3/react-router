import type React from "react";

const Event = () => {
  const clickHandler = (event: React.MouseEvent, age: number) => {
    console.log(age);
    console.log(event);
  };

  return <button onClick={(event) => clickHandler(event, 24)}></button>;
};

// passing event handler from parent to child.
const Event2 = () => {
  const clickHandler = (event: React.MouseEvent, age: number) => {
    console.log(age);
    console.log(event);
  };

  return <ChildComponent onClick={clickHandler} />;
};

type ChildProps = {
  onClick: (event: React.MouseEvent, age: number) => void;
};

const ChildComponent = ({ onClick }: ChildProps) => {
  return <button onClick={(event) => onClick(event, 23)}></button>;
};

export default Event;
