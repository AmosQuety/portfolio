import React from "react";
import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { usePortfolio } from "../context/PortfolioContext";
import { PANEL, PRIMARY_BUTTON, SECONDARY_BUTTON, SectionHeading, SIGNAL_TAG, TAG } from "../components/editorial";
import { 
  FaBookOpen, 
  FaPython, 
  FaGithub, 
  FaExternalLinkAlt, 
  FaTerminal, 
  FaCodeBranch, 
  FaCogs, 
  FaLightbulb 
} from "react-icons/fa";

const DevToIcon = ({ size = 16, className = "" }) => (
  <svg
    viewBox="0 0 448 512"
    width={size}
    height={size}
    className={className}
    fill="currentColor"
  >
    <path d="M120.12 208.29c-3.88-2.9-7.77-4.35-11.65-4.35H91.03v104.06h17.45c3.88 0 7.77-1.45 11.65-4.35 3.88-2.9 5.82-7.25 5.82-13.06v-69.25c-.01-5.8-1.95-10.15-5.83-13.05zM358.3 203.94h-29.11v104.06h29.11c21.84 0 32.76-10.92 32.76-32.76v-38.54c0-21.84-10.92-32.76-32.76-32.76zm-29.11 34.5h29.11c6.24 0 9.36 3.12 9.36 9.36v38.54c0 6.24-3.12 9.36-9.36 9.36h-29.11V238.44zm-82.74-34.5H217.3v104.06h29.11V273.06h21.84v-31.2h-21.84v-7.28h29.11v-30.64zM400 32H48C21.5 32 0 53.5 0 80v352c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48V80c0-26.5-21.5-48-48-48zM143.5 304.5c0 21.8-10.9 32.8-32.8 32.8H70.7V175.4h40c21.8 0 32.8 10.9 32.8 32.8v96.3zm113.8 0c0 21.8-10.9 32.8-32.8 32.8h-46.3V175.4h79.1v32.8h-46.3v21.8h34.6v32.8h-34.6v21.8h46.3v20.1zm123.6-32.8c0 21.8-10.9 32.8-32.8 32.8h-40V175.4h40c21.8 0 32.8 10.9 32.8 32.8v96.3z" />
  </svg>
);

const Articles = ({ connection }) => {
  const { activeLens } = usePortfolio();

  const isResilientMode = activeLens === "resilient";
  const isEngineerMode = activeLens === "engineer";
  const isRecruiterMode = activeLens === "recruiter";

  // Check if animations should be disabled due to connection constraints or resilience mode
  const shouldAnimate = connection === "fast" && !isResilientMode;

  const articleInfo = {
    title: "Why Your Python Docstrings Lie (And How to Fix It)",
    publication: "Published on Dev.to",
    link: "https://dev.to/amosquety/why-your-python-docstrings-lie-and-how-to-fix-it-1f31",
    github: "https://github.com/AmosQuety/PyCodeCommenter",
    summary: 
      "This article explores the problem of documentation drift in Python projects, where docstrings become outdated as code evolves. It introduces PyCodeCommenter, an open-source developer tool I built to generate, validate, and measure documentation coverage using AST-based analysis instead of AI-generated guesses.",
    technologies: [
      "Python", 
      "AST", 
      "CLI Tooling", 
      "Open Source", 
      "Documentation Automation", 
      "GitHub Actions", 
      "Pre-commit"
    ],
    whyItMatters: 
      "Accurate documentation is critical for maintainable software. This article advocates treating documentation as a verifiable part of the codebase rather than a manually maintained afterthought.",
    highlights: [
      "Explains why AI-generated docstrings often become inaccurate over time.",
      "Demonstrates deterministic validation of parameters, return types, exceptions, and documentation quality.",
      "Shows how documentation validation can be integrated into CI/CD pipelines and pre-commit hooks.",
      "Introduces the --dry-run and --backup features added in PyCodeCommenter v2.1.0.",
      "Provides practical examples and configuration options for maintaining high-quality Python documentation."
    ]
  };

  const getTechIcon = (tech) => {
    switch (tech) {
      case "Python":
        return <FaPython aria-hidden="true" />;
      case "AST":
        return <FaCogs aria-hidden="true" />;
      case "CLI Tooling":
        return <FaTerminal aria-hidden="true" />;
      case "GitHub Actions":
      case "Pre-commit":
        return <FaCodeBranch aria-hidden="true" />;
      default:
        return <FaBookOpen aria-hidden="true" />;
    }
  };

  // 1. Resilience Mode Render (High Contrast, minimal footprint, fast loading)
  if (isResilientMode) {
    return (
      <div className="w-full text-ink py-12">
        <div className="max-w-4xl mx-auto">
          <div className="border-2 border-ink p-6 bg-paper">
            <span className="text-sm font-semibold text-muted block mb-2">
              Featured Article · {articleInfo.publication}
            </span>
            <h2 className="font-display text-2xl font-extrabold mb-4 text-ink">
              {articleInfo.title}
            </h2>
            <p className="text-sm text-ink mb-6 leading-relaxed">
              {articleInfo.summary}
            </p>

            <div className="mb-6">
              <h3 className="text-sm font-bold text-ink mb-2">Key highlights</h3>
              <ul className="space-y-1.5 text-xs text-muted">
                {articleInfo.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span aria-hidden="true">•</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-line pt-4 flex flex-wrap gap-4">
              <a
                href={articleInfo.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold underline uppercase text-ink hover:decoration-signal decoration-2 underline-offset-4"
              >
                Read on Dev.to <FaExternalLinkAlt size={10} />
              </a>
              <a
                href={articleInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold underline uppercase text-ink hover:decoration-signal decoration-2 underline-offset-4"
              >
                View PyCodeCommenter GitHub <FaGithub size={12} />
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Common variants for framer motion
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 100, damping: 15 } 
    }
  };

  // 2. Main Render (Recruiter & Engineer Mode)
  return (
    <div className="text-ink py-12 md:py-16 relative">
      <div className="max-w-7xl mx-auto">
        <SectionHeading title="Featured article" index="05" />

        <motion.div
          variants={cardVariants}
          initial={shouldAnimate ? "hidden" : "visible"}
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className={`relative ${PANEL} p-6 md:p-10 group overflow-hidden`}
        >

          <div className="relative z-10 flex flex-col lg:flex-row gap-8 lg:gap-12">
            {/* Left Content Column */}
            <div className="flex-1 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className={`${TAG} gap-1.5`}>
                  <DevToIcon size={12} /> {articleInfo.publication}
                </span>
                <span className={`${TAG} gap-1.5`}>
                  <FaPython size={12} /> Python AST
                </span>
              </div>

              <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold leading-[0.98] tracking-[-0.02em] text-ink">
                <a href={articleInfo.link} target="_blank" rel="noopener noreferrer" className="hover:underline decoration-signal decoration-4 underline-offset-4">
                  {articleInfo.title}
                </a>
              </h3>

              <p className="text-ink text-base md:text-lg leading-relaxed">
                {articleInfo.summary}
              </p>

              {/* Dynamic highlights or matters based on lens */}
              {isRecruiterMode ? (
                <div className="p-5 bg-paper border-l-4 border-ink">
                  <h4 className="flex items-center gap-2 text-sm font-bold text-ink mb-3">
                    <FaLightbulb aria-hidden="true" /> Why it matters
                  </h4>
                  <p className="text-sm md:text-base text-ink leading-relaxed">
                    "{articleInfo.whyItMatters}"
                  </p>
                  <div className="mt-4 pt-3 border-t border-line grid grid-cols-2 gap-4 text-xs font-semibold text-muted">
                    <div>
                      <span className="font-display text-ink block font-extrabold text-3xl">40%+</span>
                      Saved Doc Overhead
                    </div>
                    <div>
                      <span className="font-display text-ink block font-extrabold text-3xl">100%</span>
                      Deterministic Coverage
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-ink">Key highlights and core architecture</h4>
                  <ul className="space-y-3">
                    {articleInfo.highlights.map((highlight, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span aria-hidden="true" className="mt-[0.6em] block h-[2px] w-3 flex-shrink-0 bg-ink" />
                        <span className="text-sm text-ink">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technologies Badges */}
              <div className="pt-2">
                <h4 className="text-sm font-bold text-ink mb-3">Technologies featured</h4>
                <div className="flex flex-wrap gap-2">
                  {articleInfo.technologies.map((tech) => (
                    <span
                      key={tech}
                      className={`${TAG} gap-1.5`}
                    >
                      {getTechIcon(tech)}
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Action / Visual Column */}
            <div className="lg:w-[320px] flex-shrink-0 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-line pt-6 lg:pt-0 lg:pl-8">
              <div className="space-y-4 mb-6">
                <div className="hidden lg:block aspect-video bg-ink p-4 relative overflow-hidden">
                  <div className="relative z-10 flex flex-col justify-between h-full">
                    <span className={`${SIGNAL_TAG} w-max`}>
                      v2.1.0 Feature
                    </span>
                    <code className="text-sm text-paper block font-mono">
                      pycodecommenter --dry-run
                    </code>
                    <span className="text-xs text-paper/70 block font-semibold">
                      AST-Based Verification Engine
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-sm text-muted leading-relaxed">
                    Documentation shouldn't be an afterthought. Read the breakdown of how to enforce verification checks on docstrings.
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-line">
                <motion.a
                  whileHover={shouldAnimate ? { y: -1 } : {}}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  href={articleInfo.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full justify-center ${PRIMARY_BUTTON}`}
                >
                  <DevToIcon size={16} /> Read full article
                </motion.a>
                
                <motion.a
                  whileHover={shouldAnimate ? { y: -1 } : {}}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  href={articleInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full justify-center ${SECONDARY_BUTTON}`}
                >
                  <FaGithub size={16} /> Explore on GitHub
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

Articles.propTypes = {
  connection: PropTypes.string,
};

export default Articles;
