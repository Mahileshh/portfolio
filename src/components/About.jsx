import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { User, MapPin, Briefcase } from "lucide-react";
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
          <h2 className="section-title">About</h2>
        </motion.div>

        <div className="grid md:grid-cols-[1fr_2fr] gap-10 items-start">
          {/* Left – Quick Info */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-3 text-secondary-custom">
                <User size={16} />
                <span>{personalInfo.name}</span>
              </div>
              <div className="flex items-center gap-3 text-secondary-custom">
                <MapPin size={16} />
                <span>{personalInfo.location}</span>
              </div>
              <div className="flex items-center gap-3 text-secondary-custom">
                <Briefcase size={16} />
                <span>Available for work</span>
              </div>
            </div>
          </motion.div>

          {/* Right – Description */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col gap-4 text-secondary-custom leading-relaxed text-sm md:text-base"
          >
            {aboutData.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
            
            <div className="flex flex-wrap gap-2 mt-4">
              {["Full-Stack", "MERN Stack", "Java", "Python", "REST APIs"].map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-md bg-secondary-custom border border-custom text-xs font-medium text-primary-custom"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
