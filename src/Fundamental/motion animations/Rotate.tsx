import * as motion from "motion/react-client";

const Rotate = () => {
  return (
    <motion.div
      style={{
        width: 100,
        height: 100,
        borderRadius: 5,
        backgroundColor: "tomato",
      }}
      animate={{ rotate: 360 }}
      transition={{ duration: 2, ease: "linear" }}
    ></motion.div>
  );
};

export default Rotate;
