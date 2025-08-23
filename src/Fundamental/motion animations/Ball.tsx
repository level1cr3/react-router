import * as motion from "motion/react-client";

const Ball = () => {
  return (
    <motion.div
      style={{
        width: 100,
        height: 100,
        backgroundColor: "red",
        borderRadius: 50,
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 0.4,
        scale: { type: "spring", visualDuration: 0.4, bounce: 0.77 },
      }}
    ></motion.div>
  );
};

export default Ball;

// if you don't want initial value to be picked from dom. provide initial value in initial attribute.
