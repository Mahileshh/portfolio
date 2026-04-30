import { personalInfo } from "../data/portfolioData";
import { Mail, ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="py-8 border-t border-custom bg-primary-custom">
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-primary-custom text-sm font-poppins">Mahilesh A</p>
            <p className="text-xs text-muted-custom mt-1">
              &copy; {new Date().getFullYear()} All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-custom hover:text-primary-custom transition-colors"
            >
              <FaGithub size={16} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-custom hover:text-primary-custom transition-colors"
            >
              <FaLinkedin size={16} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-muted-custom hover:text-primary-custom transition-colors"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
