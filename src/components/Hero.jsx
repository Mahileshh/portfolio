 import { motion } from "framer-motion";
import { ArrowDown, Download, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";
import { heroData, personalInfo } from "../data/portfolioData";

export default function Hero() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 pb-10"
    >
      <div className="absolute inset-0 dot-pattern opacity-50 pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 flex flex-col items-start">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 px-3 py-1 rounded-full border border-custom text-xs font-medium text-secondary-custom mb-8 mono bg-primary-custom"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent-custom animate-pulse" />
          Available for opportunities
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl md:text-6xl tracking-tight text-primary-custom mb-4 font-poppins min-h-[1.2em]"
        >
          Hi, I'm{" "}
          <TypeAnimation
            sequence={["Mahilesh.", 1000]}
            wrapper="span"
            speed={50}
            className="text-accent-custom"
            cursor={true}
          />
        </motion.h1>

        {/* Role */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl md:text-3xl text-secondary-custom mb-6 font-montserrat"
        >
          A <span className="text-gradient font-bold">Full Stack Developer</span> building scalable web apps.
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-base md:text-lg text-muted-custom max-w-2xl mb-10 leading-relaxed"
        >
          I specialize in the MERN stack to engineer responsive, user-centric applications that solve real-world problems. Currently seeking entry-level Software Engineering roles.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap items-center gap-4 mb-12"
        >
          <button
            onClick={() => scrollTo("projects")}
            className="btn-primary px-6 py-2.5 rounded-md font-medium text-sm flex items-center gap-2"
          >
            View Projects <ArrowDown size={14} />
          </button>

          <a
            href="/resume.pdf"
            download="Mahilesh_Resume.pdf"
            className="text-sm font-medium text-secondary-custom hover:text-accent-custom transition-colors flex items-center gap-2 px-4 py-2.5"
          >
            <Download size={14} /> Resume
          </a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex items-center gap-5 text-muted-custom"
        >
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary-custom transition-colors"
          >
            <FaGithub size={20} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary-custom transition-colors"
          >
            <FaLinkedin size={20} />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="hover:text-primary-custom transition-colors"
          >
            <Mail size={20} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
