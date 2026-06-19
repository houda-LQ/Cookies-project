// src/components/CookieSlide.jsx

import { motion } from "framer-motion";
import FloatingElements from "./FloatingElements";

export default function CookieSlide({ cookie }) {
  return (
    <section
      style={{ backgroundColor: cookie.bgColor }}
      className="relative w-full h-screen overflow-hidden flex items-center justify-center px-6"
    >
      {/* BIG BACKGROUND TEXT */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <h1
          style={{ color: `${cookie.textColor}20` }}
          className="text-[20vw] font-black uppercase whitespace-nowrap"
        >
          {cookie.bigText}
        </h1>
      </div>

      {/* FLOATING ELEMENTS */}
      <FloatingElements items={cookie.floating} />

      {/* MAIN CONTENT */}
      <div className="relative z-20 flex flex-col items-center text-center">

        {/* COOKIE IMAGE */}
        <motion.img
          src={cookie.image}
          alt={cookie.name}
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{
            duration: 1,
          }}
          viewport={{ once: false }}
          className="w-[300px] md:w-[500px] drop-shadow-[0_35px_35px_rgba(0,0,0,0.25)]"
        />

        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.2,
            duration: 0.8,
          }}
          className="mt-8 text-4xl md:text-6xl font-black text-[#6B3E2E]"
        >
          {cookie.name}
        </motion.h2>

        {/* DESCRIPTION */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.4,
            duration: 0.8,
          }}
          className="mt-6 text-lg md:text-xl text-[#6B3E2E] max-w-2xl leading-relaxed"
        >
          {cookie.subtitle}
        </motion.p>

        {/* BUTTON */}
        {/* <motion.button
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.6,
            duration: 0.8,
          }}
          className="mt-10 bg-[#6B3E2E] text-[#FFC1CC] px-8 py-4 rounded-full text-lg font-semibold shadow-xl hover:scale-105 transition duration-300"
        >
          Order via WhatsApp
        </motion.button> */}
      </div>
    </section>
  );
}