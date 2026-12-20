import React from "react";
import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { usePortfolio } from "../context/PortfolioContext";
import { 
  FaBookOpen, 
  FaPython, 
  FaGithub, 
  FaExternalLinkAlt, 
  FaCheckCircle, 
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
        return <FaPython className="text-yellow-800 dark:text-yellow-500" />;
      case "AST":
        return <FaCogs className="text-purple-700 dark:text-purple-400" />;
      case "CLI Tooling":
        return <FaTerminal className="text-blue-700 dark:text-blue-400" />;
      case "GitHub Actions":
      case "Pre-commit":
        return <FaCodeBranch className="text-orange-700 dark:text-orange-400" />;
      default:
        return <FaBookOpen className="text-emerald-700 dark:text-emerald-400" />;
    }
  };

  // 1. Resilience Mode Render (High Contrast, minimal footprint, fast loading)
  if (isResilientMode) {
    return (
      <div className="w-full text-ink py-12 px-4 sm:px-6 lg:px-8 border-t border-line">
        <div className="max-w-4xl mx-auto">
          <div className="border border-line p-6 rounded-lg bg-black">
            <span className="text-xs uppercase tracking-widest font-bold text-amber-800 dark:text-amber-500 block mb-2">
              Featured Article · {articleInfo.publication}
            </span>
            <h2 className="text-2xl font-bold mb-4 font-['Geist'] text-ink">
              {articleInfo.title}
            </h2>
            <p className="text-sm text-ink mb-6 leading-relaxed">
              {articleInfo.summary}
            </p>

            <div className="mb-6">
              <h3 className="text-xs font-bold text-amber-800 dark:text-amber-500 uppercase tracking-wider mb-2">Key Highlights:</h3>
              <ul className="space-y-1.5 text-xs text-muted">
                {articleInfo.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-amber-800 dark:text-amber-500">•</span>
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
                className="inline-flex items-center gap-1.5 text-xs font-bold underline uppercase text-ink hover:text-amber-800 dark:hover:text-amber-400"
              >
                Read on Dev.to <FaExternalLinkAlt size={10} />
              </a>
              <a
                href={articleInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold underline uppercase text-ink hover:text-amber-800 dark:hover:text-amber-400"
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
    <div className="text-ink py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-paper/40 relative">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center mb-12">
          <div className="h-[3px] w-24 bg-gradient-to-r from-transparent via-pink-500 to-transparent mb-4" />
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-pink-700 dark:text-pink-400 uppercase tracking-widest font-['Geist']">
            Featured Article
          </h2>
        </div>

        <motion.div
          variants={cardVariants}
          initial={shouldAnimate ? "hidden" : "visible"}
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative bg-paper/60 backdrop-blur-xl border border-line/80 rounded-3xl p-6 md:p-10 shadow-2xl hover:border-pink-500/30 transition-all duration-500 group overflow-hidden"
        >
          {/* Glassmorphic Background Accents */}
          <div className="absolute -right-20 -top-20 w-80 h-80 bg-pink-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-pink-500/10 transition-all duration-700" />
          <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-cyan-500/10 transition-all duration-700" />

          <div className="relative z-10 flex flex-col lg:flex-row gap-8 lg:gap-12">
            {/* Left Content Column */}
            <div className="flex-1 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-pink-500/10 border border-pink-500/20 text-pink-700 dark:text-pink-400 rounded-full text-xs font-bold uppercase tracking-wider">
                  <DevToIcon size={12} /> {articleInfo.publication}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 text-cyan-700 dark:text-cyan-400 rounded-full text-xs font-bold uppercase tracking-wider">
                  <FaPython size={12} /> Python AST
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight text-ink group-hover:text-pink-700 dark:group-hover:text-pink-300 transition-colors duration-300 font-['Geist']">
                <a href={articleInfo.link} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {articleInfo.title}
                </a>
              </h3>

              <p className="text-ink text-base md:text-lg leading-relaxed">
                {articleInfo.summary}
              </p>

              {/* Dynamic highlights or matters based on lens */}
              {isRecruiterMode ? (
                <div className="p-5 rounded-2xl bg-cyan-500/5 border border-cyan-500/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
                  <h4 className="flex items-center gap-2 text-sm font-bold text-cyan-700 dark:text-cyan-400 uppercase tracking-widest mb-3">
                    <FaLightbulb /> Why It Matters (ROI & Impact)
                  </h4>
                  <p className="text-sm md:text-base text-ink leading-relaxed italic">
                    "{articleInfo.whyItMatters}"
                  </p>
                  <div className="mt-4 pt-3 border-t border-cyan-500/10 grid grid-cols-2 gap-4 text-xs font-semibold text-muted uppercase tracking-wider">
                    <div>
                      <span className="text-cyan-700 dark:text-cyan-400 block font-bold text-lg">40%+</span>
                      Saved Doc Overhead
                    </div>
                    <div>
                      <span className="text-cyan-700 dark:text-cyan-400 block font-bold text-lg">100%</span>
                      Deterministic Coverage
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-pink-700 dark:text-pink-400 uppercase tracking-widest">Key Highlights & Core Architecture:</h4>
                  <ul className="space-y-3">
                    {articleInfo.highlights.map((highlight, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <FaCheckCircle className="text-pink-700 dark:text-pink-400 mt-1 flex-shrink-0" size={14} />
                        <span className="text-sm text-ink">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technologies Badges */}
              <div className="pt-2">
                <h4 className="text-xs font-bold text-muted uppercase tracking-widest mb-3">Technologies Featured:</h4>
                <div className="flex flex-wrap gap-2">
                  {articleInfo.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 px-3 py-1 bg-surface/60 hover:bg-surface text-ink text-xs rounded-lg transition-colors border border-line/50"
                    >
                      {getTechIcon(tech)}
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Action / Visual Column */}
            <div className="lg:w-[320px] flex-shrink-0 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-line/80 pt-6 lg:pt-0 lg:pl-8">
              <div className="space-y-4 mb-6">
                <div className="hidden lg:block aspect-video rounded-xl bg-gradient-to-br from-pink-500/20 to-purple-600/20 border border-pink-500/10 p-4 relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
                  <div className="absolute inset-0 bg-paper/40" />
                  <div className="relative z-10 flex flex-col justify-between h-full">
                    <span className="text-[10px] uppercase tracking-widest text-pink-700 dark:text-pink-400 font-bold bg-pink-400/10 px-2 py-0.5 rounded w-max">
                      v2.1.0 Feature
                    </span>
                    <code className="text-xs text-cyan-700 dark:text-cyan-300 block font-mono">
                      pycodecommenter --dry-run
                    </code>
                    <span className="text-[10px] text-muted block font-semibold">
                      AST-Based Verification Engine
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs text-muted leading-relaxed">
                    Documentation shouldn't be an afterthought. Read the breakdown of how to enforce verification checks on docstrings.
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-line/80">
                <motion.a
                  whileHover={shouldAnimate ? { scale: 1.02 } : {}}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  href={articleInfo.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2.5 bg-pink-500 hover:bg-pink-600 text-white font-bold text-sm py-3 px-6 rounded-2xl shadow-lg transition duration-300 hover:shadow-pink-500/20"
                >
                  <DevToIcon size={16} /> Read Full Article
                </motion.a>
                
                <motion.a
                  whileHover={shouldAnimate ? { scale: 1.02 } : {}}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  href={articleInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2.5 bg-surface hover:bg-plate text-ink font-bold text-sm py-3 px-6 rounded-2xl border border-line transition duration-300"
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
