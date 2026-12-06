"use client";

import { motion } from "framer-motion";
import Section from "@/components/common/Section";

export default function SobreMim() {
  return (
    <Section id="sobre" title="Sobre Mim">
      <motion.div
        className="max-w-3xl border-l-4 border-white pl-6 text-left"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <p className="mb-4 text-lg leading-relaxed text-neutral-300">
          Sou um desenvolvedor full-stack focado em criar soluções eficientes e bem estruturadas. Tenho
          uma base sólida em lógica de programação e venho aplicando esses conhecimentos em projetos
          práticos que envolvem desde APIs até automações e infraestrutura em nuvem.
        </p>
        <p className="text-lg leading-relaxed text-neutral-300">
          Atualmente, atuo como DevOps, com foco em automação, integração contínua e infraestrutura como
          código. Anteriormente, desenvolvi aplicativos com React Native e websites como freelancer, sempre
          priorizando performance, clareza no código e uma ótima experiência para o usuário.
        </p>
      </motion.div>
    </Section>
  );
}
