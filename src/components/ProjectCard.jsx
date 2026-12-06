"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { asset } from "@/lib/site";

export default function ProjectCard({ project, index = 0 }) {
  const { name, description, tags = [], site, github, video } = project;

  return (
    <motion.article
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 text-left shadow-md backdrop-blur-md"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, type: "spring", stiffness: 300, damping: 20 }}
      whileHover={{ y: -6 }}
    >
      {video && (
        <video src={asset(video)} controls preload="metadata" className="h-44 w-full object-cover" />
      )}

      <div className="flex grow flex-col p-5">
        <h3 className="text-lg font-semibold text-white">{name}</h3>
        <p className="mt-2 grow text-sm text-neutral-300">{description}</p>

        {tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tecnologias">
            {tags.map((tag) => (
              <li key={tag} className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs text-neutral-200">
                {tag}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-5 flex gap-3">
          {site && (
            <a
              href={site}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-neutral-900 transition hover:opacity-80"
            >
              <ExternalLink size={16} aria-hidden="true" /> Ver projeto
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/50 px-3 py-1.5 text-sm text-white transition hover:opacity-80"
            >
              <Github size={16} aria-hidden="true" /> Código
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
