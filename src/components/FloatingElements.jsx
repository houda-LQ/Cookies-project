// src/components/FloatingElements.jsx

import { motion } from "framer-motion";

export default function FloatingElements({ items }) {
  return (
    <>
      {items.map((item, index) => (
        <motion.img
          key={index}
          src={item}
          alt="floating"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, 0],
          }}
          transition={{
            duration: 4 + index,
            repeat: Infinity,
          }}
          className={`
            absolute drop-shadow-2xl

            ${index === 0 ? "top-24 left-10 w-40" : ""}
            ${index === 1 ? "top-32 right-16 w-50" : ""}
            ${index === 2 ? "bottom-20 left-24 w-40" : ""}
          `}
        />
      ))}
    </>
  );
}