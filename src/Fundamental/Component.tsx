type myProp = {
  firstName: string;
  icon: string;
};

const Component = ({ firstName, icon }: myProp) => {
  return (
    <>
      {1 + 2 + 3}
      <p>{firstName}</p>
      <p>{icon}</p>
      <p>Hello World</p>
      <button>Click me!</button>
    </>
  );
};

export default Component;
