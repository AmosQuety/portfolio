// sections/Projects.js

import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import { SectionHeading } from "../../components/editorial";

import { projects } from "../../data/projects";

function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  return (
    <div className="text-ink">
      <div className="max-w-7xl mx-auto">
        <SectionHeading title="Projects" index="05" />

        {/* APK Installation Instructions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-8 p-5 bg-surface border-l-4 border-ink"
        >
          <h3 className="font-display font-extrabold text-ink mb-2">Testing the mobile apps</h3>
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
    </div>
  );
}

export default Projects;