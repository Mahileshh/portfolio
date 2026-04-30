import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award } from "lucide-react";
import { certificationsData } from "../data/portfolioData";

export default function Certifications() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  if (!certificationsData || certificationsData.length === 0) return null;

  return (
    <section id="certifications" className="py-20 relative border-t border-custom" ref={ref}>
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="section-title">Certifications</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {certificationsData.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-6 rounded-xl border border-custom bg-secondary-custom card-hover flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 shrink-0 rounded-full bg-primary-custom border border-custom flex items-center justify-center text-accent-custom">
                    <Award size={18} />
                  </div>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-primary-custom border border-custom text-accent-custom mono break-words">
                    {cert.badge}
                  </span>
                </div>
                <h3 className="text-primary-custom text-base mb-2 font-poppins leading-snug">
                  {cert.title}
                </h3>
                <p className="text-secondary-custom text-sm font-montserrat">
                  Issued by {cert.issuer}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
