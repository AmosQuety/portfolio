// sections/Projects.js

import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

import { projects } from "../../data/projects";

function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  return (
    <section
      id="projects"
      className="py-16 md:py-24 bg-paper text-ink"
    >
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-bold mb-12 text-center text-cyan-700 dark:text-cyan-400 uppercase tracking-widest font-['Geist']"
        >
          View Projects
        </motion.h2>

        {/* APK Installation Instructions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-8 p-4 bg-surface/50 rounded-lg border border-cyan-400/20"
        >
          <h3 className="text-cyan-700 dark:text-cyan-400 font-semibold mb-2">📱 Testing Mobile Apps</h3>
          <p className="text-sm text-muted">
            To test my Android apps: Click the download link, allow &ldquo;Install from unknown sources&rdquo; when prompted,
            and tap &ldquo;Install anyway&rdquo; if Play Protect warns you. These are safe portfolio demo apps.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;