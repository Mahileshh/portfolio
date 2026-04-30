import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { personalInfo, languagesData } from "../data/portfolioData";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone}`,
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "Mahileshh",
    href: personalInfo.github,
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "mahilesh-anandan",
    href: personalInfo.linkedin,
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="contact" className="py-20 relative border-t border-custom" ref={ref}>
      <div className="max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="section-title">Contact</h2>
          <p className="text-secondary-custom mt-4 text-sm max-w-lg mx-auto">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, feel free to reach out!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-6 md:gap-10"
        >
          {contactLinks.map(({ icon: Icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-secondary-custom hover:text-primary-custom transition-colors group"
            >
              <div className="w-10 h-10 rounded-full border border-custom bg-secondary-custom flex items-center justify-center group-hover:border-[var(--accent)] group-hover:text-accent-custom transition-colors">
                <Icon size={16} />
              </div>
              <span className="font-inter-medium">{value}</span>
            </a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary-custom border border-custom text-sm text-secondary-custom"
        >
          <MapPin size={16} className="text-muted-custom" />
          <span>{personalInfo.location}</span>
        </motion.div>
      </div>
    </section>
  );
}
