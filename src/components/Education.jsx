import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { educationData } from "../data/portfolioData";

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="education" className="py-20 relative border-t border-custom" ref={ref}>
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="section-title">Education</h2>
        </motion.div>

        <div className="space-y-8">
          {educationData.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8 group"
            >
              <div className="text-sm text-muted-custom mono w-28 shrink-0">
                {edu.duration}
              </div>
              <div>
                <h3 className="text-primary-custom text-base mb-1 font-poppins">
                  {edu.degree}
                </h3>
                <p className="text-secondary-custom text-sm font-montserrat mb-2">
                  {edu.institution}
                </p>
                {edu.grade && (
                  <span className="text-xs font-medium px-2 py-0.5 rounded-md border border-custom bg-secondary-custom text-accent-custom mono">
                    {edu.grade}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
