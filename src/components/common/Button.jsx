"use client";

import { motion } from "framer-motion";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-neutral-900 shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-900";

const motionProps = {
  whileHover: { scale: 1.05, y: -3, boxShadow: "0px 12px 25px rgba(0,0,0,0.35)" },
  whileTap: { scale: 0.97, y: 0 },
  transition: { duration: 0.15, ease: "easeOut" },
};

/** Botão primário. Renderiza um link quando recebe `href`. */
export default function Button({ href, children, className = "", ...props }) {
  if (href) {
    return (
      <motion.a href={href} className={`${base} ${className}`} {...motionProps} {...props}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button className={`${base} ${className}`} {...motionProps} {...props}>
      {children}
    </motion.button>
  );
}
