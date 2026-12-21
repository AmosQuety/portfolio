import {
  FaLinkedin,
  FaTwitter,
  FaGithub,
  FaWhatsapp,
  FaTerminal,
} from "react-icons/fa";
import { motion } from "framer-motion";
import CopyEmailButton from "../CopyEmailButton";
import { FOCUS_RING, PANEL } from "../../components/editorial";

const socialLinks = [
  {
    icon: <FaLinkedin size={20} />,
    name: "LinkedIn",
    url: "https://linkedin.com/in/nabasa-amos",
  },
  {
    icon: <FaTwitter size={20} />,
    name: "X/Twitter",
    url: "https://x.com/amosnabasa7",
  },
  {
    icon: <FaGithub size={20} />,
    name: "GitHub",
    url: "https://github.com/AmosQuety",
  },

  {
    icon: <FaWhatsapp size={20} />,
    name: "WhatsApp",
    url: "https://wa.me/256703293471",
  },
];

export const SocialLinks = () => {
  const handleEmailClick = (e, url) => {
    // Only prevent default for email links
    if (url.startsWith("mailto:")) {
      e.preventDefault();
      window.location.href = url;
    }
    // Other links will follow their normal behavior
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      viewport={{ once: true }}
      className={`${PANEL} p-6 sm:p-8`}
    >
      <h3 className="font-display text-2xl font-extrabold mb-6 text-ink flex items-center gap-3">
        <FaTerminal aria-hidden="true" />
        Connect with me
      </h3>

      <div className="border-t border-line">
        {socialLinks.map((link) => (
          <a
            key={link.name}
            href={link.url}
            target={link.url.startsWith("mailto:") ? "_self" : "_blank"}
            rel="noopener noreferrer"
            onClick={(e) => handleEmailClick(e, link.url)}
            className={`group flex min-h-[56px] items-center gap-4 border-b border-line px-1 text-ink transition-colors hover:bg-paper ${FOCUS_RING}`}
          >
            <span aria-hidden="true">{link.icon}</span>
            <span className="font-semibold">{link.name}</span>
            <span aria-hidden="true" className="ml-auto text-muted transition-transform group-hover:translate-x-1">→</span>
          </a>
        ))}
      </div>
      <CopyEmailButton />
    </motion.div>
  );
};
