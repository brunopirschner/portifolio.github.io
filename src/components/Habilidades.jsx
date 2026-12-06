"use client";

import { motion } from "framer-motion";
import Section from "@/components/common/Section";
import { skillGroups } from "@/data/skills";

function SkillCard({ skill, index }) {
  const Icon = skill.icon;

  return (
    <motion.li
      className="flex flex-col items-center justify-center rounded-xl bg-neutral-800 p-5 shadow-md"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      whileHover={{ scale: 1.1 }}
    >
      <Icon size={40} className="text-white" aria-hidden="true" />
      <span className="mt-2 text-center text-sm text-white">{skill.name}</span>
    </motion.li>
  );
}

export default function Habilidades() {
  return (
    <Section id="habilidades" title="Linguagens e Tecnologias">
      <div className="flex w-full max-w-7xl flex-col gap-16 lg:flex-row">
        {skillGroups.map((group) => (
          <div key={group.title} className="flex-1">
            <h3 className="mb-6 text-xl font-semibold text-white">{group.title}</h3>
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3">
              {group.skills.map((skill, i) => (
                <SkillCard key={skill.name} skill={skill} index={i} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
