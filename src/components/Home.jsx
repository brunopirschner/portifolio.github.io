"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import SocialLinks from "@/components/common/SocialLinks";
import { site } from "@/lib/site";

// "Hello World" em diferentes linguagens e tecnologias para o efeito de digitação.
const PHRASES = [
  'console.log("Hello World")',
  'print("Hello World")',
  '<?php echo "Hello World"; ?>',
  "SELECT 'Hello World';",
  "<h1>Hello World</h1>",
  'body::after { content: "Hello World"; }',
  "export default function App() { return <h1>Hello World</h1>; }",
  'app.get("/", (req, res) => res.send("Hello World"));',
  "Route::get('/', fn () => 'Hello World');",
  'def hello(request): return HttpResponse("Hello World")',
  'CMD echo "Hello World"',
];

const TYPING_SPEED_MS = 80;
const PAUSE_MS = 1200;

function useTypewriter(phrases) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [length, setLength] = useState(0);

  useEffect(() => {
    const phrase = phrases[phraseIndex];
    const done = length >= phrase.length;

    const timeout = setTimeout(
      () => {
        if (done) {
          setLength(0);
          setPhraseIndex((i) => (i + 1) % phrases.length);
        } else {
          setLength((l) => l + 1);
        }
      },
      done ? PAUSE_MS : TYPING_SPEED_MS,
    );

    return () => clearTimeout(timeout);
  }, [phrases, phraseIndex, length]);

  return phrases[phraseIndex].slice(0, length);
}

export default function Home() {
  const text = useTypewriter(PHRASES);

  return (
    <motion.section
      id="inicio"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="flex min-h-screen flex-col items-center justify-center px-4 py-24 text-center sm:px-6"
    >
      <div className="flex max-w-3xl flex-col items-center gap-6">
        <p className="min-h-[1.75rem] font-mono text-sm text-neutral-300 sm:text-lg" aria-hidden="true">
          {text}
          <span className="animate-pulse">|</span>
        </p>

        <h1 className="text-4xl font-bold text-white md:text-5xl">
          {site.name}
          <span className="mt-2 block text-neutral-300">{site.role}</span>
        </h1>

        <p className="text-neutral-300">
          Apaixonado por desenvolvimento, construo minha trajetória como full-stack, unindo prática em
          projetos reais e evolução profissional.
        </p>

        <SocialLinks className="mt-4" />
      </div>
    </motion.section>
  );
}
