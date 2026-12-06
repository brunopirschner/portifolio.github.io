"use client";

import { motion } from "framer-motion";
import { FaEnvelope, FaUser } from "react-icons/fa";
import Button from "@/components/common/Button";
import Section from "@/components/common/Section";
import { site } from "@/lib/site";

const inputClass =
  "w-full rounded-lg border border-neutral-700 bg-transparent py-3 text-white placeholder-neutral-400 transition-all duration-200 hover:border-neutral-300 focus:outline-none focus:ring-2 focus:ring-neutral-300";

export default function Contato() {
  // Abre o cliente de e-mail do visitante com a mensagem já preenchida.
  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const nome = data.get("nome");
    const email = data.get("email");
    const mensagem = data.get("mensagem");

    const subject = encodeURIComponent(`Contato via portfólio — ${nome}`);
    const body = encodeURIComponent(`Nome: ${nome}\nE-mail: ${email}\n\n${mensagem}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  return (
    <Section
      id="contato"
      title="Contato"
      subtitle="Tem um projeto em mente ou quer bater um papo? Me envie uma mensagem!"
    >
      <motion.form
        onSubmit={handleSubmit}
        className="flex w-full max-w-md flex-col gap-4 text-left"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        viewport={{ once: true }}
      >
        <div className="relative">
          <label htmlFor="nome" className="sr-only">
            Nome
          </label>
          <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={18} aria-hidden="true" />
          <input id="nome" name="nome" type="text" required autoComplete="name" placeholder="Seu nome" className={`${inputClass} pl-10 pr-4`} />
        </div>

        <div className="relative">
          <label htmlFor="email" className="sr-only">
            E-mail
          </label>
          <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={18} aria-hidden="true" />
          <input id="email" name="email" type="email" required autoComplete="email" placeholder="Seu e-mail" className={`${inputClass} pl-10 pr-4`} />
        </div>

        <div>
          <label htmlFor="mensagem" className="sr-only">
            Mensagem
          </label>
          <textarea id="mensagem" name="mensagem" rows={5} required placeholder="Sua mensagem" className={`${inputClass} resize-none px-4`} />
        </div>

        <Button type="submit">Enviar mensagem</Button>
      </motion.form>

    </Section>
  );
}
