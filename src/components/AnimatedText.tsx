"use client"; // needed only if you later migrate to App Router
import { motion } from "framer-motion";

interface AnimatedTextProps {
  text: string;
}

export default function AnimatedText({ text }: AnimatedTextProps) {
  const words = text.split(" ");
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="text-3xl font-bold text-gray-900"
        >
          {word}
        </motion.span>
      ))}
    </div>
  );
}
