import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { projectsData } from "../data/portfolioData";

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="projects" className="py-20 relative border-t border-custom" ref={ref}>
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="section-title">Projects</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {projectsData.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group p-6 rounded-xl border border-custom bg-secondary-custom card-hover flex flex-col h-full"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-primary-custom text-base group-hover:text-primary-custom transition-colors font-poppins">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-custom mt-1 font-montserrat">{project.subtitle}</p>
                </div>
              </div>

              <div className="flex-grow">
                <ul className="space-y-2 mb-6">
                  {project.points.slice(0, 2).map((point, j) => (
                    <li key={j} className="text-sm text-secondary-custom leading-relaxed">
                      • {point}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-1 rounded bg-primary-custom border border-custom text-xs font-medium text-secondary-custom mono"
                  >
                    {t}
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
