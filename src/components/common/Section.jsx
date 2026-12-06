"use client";

import { motion } from "framer-motion";

/** Seção padrão da página, com título e subtítulo animados. */
export default function Section({ id, title, subtitle, children, className = "" }) {
  return (
    <section
      id={id}
      aria-labelledby={title ? `${id}-title` : undefined}
      className={`flex min-h-screen scroll-mt-20 flex-col items-center justify-center px-4 py-24 text-center sm:px-6 md:px-10 lg:px-16 ${className}`}
    >
      {title && (
        <motion.h2
          id={`${id}-title`}
          className="mb-6 text-3xl font-bold text-white md:text-4xl"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          {title}
        </motion.h2>
      )}

      {subtitle && (
        <motion.p
          className="mb-10 max-w-2xl text-neutral-300"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          {subtitle}
        </motion.p>
      )}

      {children}
    </section>
  );
}
