import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { aboutData, personalInfo } from "../data/portfolioData";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="about" className="py-20 relative border-t border-custom" ref={ref}>
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="section-title">About Me</h2>
        </motion.div>

        <div className="grid md:grid-cols-[1.5fr_1fr] gap-12 items-start">
          {/* Left Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="space-y-4 text-secondary-custom font-inter leading-relaxed text-[15px]">
              {aboutData.description1 && <p>{aboutData.description1}</p>}
              {aboutData.description2 && <p>{aboutData.description2}</p>}
            </div>

            <div className="flex gap-6 mt-8">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-inter-medium text-secondary-custom hover:text-accent-custom transition-colors group"
              >
                <FaGithub size={18} className="text-muted-custom group-hover:text-accent-custom transition-colors" />
                View GitHub
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-inter-medium text-secondary-custom hover:text-accent-custom transition-colors group"
              >
                <FaLinkedin size={18} className="text-muted-custom group-hover:text-accent-custom transition-colors" />
                LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Right Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col gap-4"
          >
            {aboutData.stats.map((stat, i) => (
              <div
                key={i}
                className="p-4 rounded-xl border border-custom bg-secondary-custom card-hover flex gap-4 items-center"
              >
                <div className="text-2xl shrink-0">{stat.icon}</div>
                <div>
                  <h4 className="text-xs font-medium text-muted-custom uppercase tracking-wider mb-0.5 font-montserrat">
                    {stat.label}
                  </h4>
                  <p className="text-sm text-primary-custom font-poppins">{stat.value}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
