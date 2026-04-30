import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skillsData } from "../data/portfolioData";

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="skills" className="py-20 relative border-t border-custom" ref={ref}>
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="section-title">Skills</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {Object.entries(skillsData).map(([category, { skills }], i) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <h3 className="text-sm text-primary-custom mb-4 font-poppins">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-md bg-secondary-custom border border-custom text-xs font-medium text-secondary-custom"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
