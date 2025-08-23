import * as motion from "motion/react-client";

const Hover = () => {
  return (
    <motion.div
      style={{
        width: 100,
        height: 100,
        borderRadius: 5,
        backgroundColor: "#46CF76",
      }}
      whileHover={{
        scale: 1.2,
        rotate: 5,
        backgroundColor: "#2BB95D",
        transition: { duration: 0.2 },
      }}
      whileTap={{ scale: 0.8, rotate: -5, backgroundColor: "#1A7A3E" }}
      onHoverStart={() => console.log("hover started!")}
      drag={true}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    ></motion.div>
  );
};

export default Hover;
