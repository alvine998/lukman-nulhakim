import ThemeToggle from "@/components/ThemeToggle";
import AnimatedText from "../components/AnimatedText";
import Section from "../components/Section";
import { cvData } from "../data/cv";
import { motion } from "framer-motion";
import { downloadPdf } from "../utils";
import { Github, Linkedin, Twitter, Instagram } from "lucide-react"; // 👈 icons

export default function Home() {
  return (
    <main className="min-h-screen bg-white transition-colors duration-500 relative overflow-hidden py-4">
      {/* Header */}
      <header className="text-center mb-12">
        <AnimatedText text={cvData.name} />
        <p className="text-lg text-gray-600">{cvData.title}</p>
      </header>

      {/* About */}
      <Section title="About Me">
        <p className="text-gray-700">{cvData.about}</p>
      </Section>

      {/* Experience */}
      <Section title="Experience">
        <div className="space-y-4">
          {cvData.experience.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              className="p-4 bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <h3 className="text-xl font-semibold text-gray-800">
                {exp.role} @ {exp.company}
              </h3>
              <p className="text-sm text-gray-500">{exp.duration}</p>
              <p className="mt-2 text-gray-700">{exp.description}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Skills */}
      <Section title="Skills">
        <div className="flex flex-wrap gap-3">
          {cvData.skills.map((skill, i) => (
            <span
              key={i}
              className="px-4 py-2 bg-indigo-500 text-white rounded-full shadow hover:scale-105 transition-transform"
            >
              {skill}
            </span>
          ))}
        </div>
      </Section>

      {/* Contact */}
      <Section title="Contact">
        <p>
          Email:{" "}
          <a href={`mailto:${cvData.contact.email}`} className="text-blue-600">
            {cvData.contact.email}
          </a>
        </p>
        <p>
          LinkedIn:{" "}
          <a href={cvData.contact.linkedin} className="text-blue-600">
            Profile
          </a>
        </p>
        <p>
          GitHub:{" "}
          <a href={cvData.contact.github} className="text-blue-600">
            Profile
          </a>
        </p>
      </Section>

      {/* Social Media */}
      <Section title="Social Media">
        <div className="flex gap-6 justify-center">
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700 hover:text-indigo-500 transition"
          >
            <Github size={28} />
          </a>
          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700 hover:text-indigo-500 transition"
          >
            <Linkedin size={28} />
          </a>
          <a
            href="https://twitter.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700 hover:text-indigo-500 transition"
          >
            <Twitter size={28} />
          </a>
          <a
            href="https://instagram.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700 hover:text-indigo-500 transition"
          >
            <Instagram size={28} />
          </a>
        </div>
      </Section>

      {/* Download PDF Button */}
      <div className="flex justify-center my-6">
        <button
          onClick={downloadPdf}
          className="px-6 py-2 bg-indigo-600 text-white rounded-xl shadow hover:bg-indigo-700 transition"
        >
          Download PDF
        </button>
      </div>
    </main>
  );
}
