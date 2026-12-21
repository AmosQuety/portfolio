// sections/Projects.js

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import { FOCUS_RING, SectionHeading } from "../../components/editorial";

import { projects } from "../../data/projects";

// Stack filters. A project matches when any of its technologies starts with one of the terms.
const STACKS = [
  { id: "all", label: "All", terms: [] },
  { id: "java", label: "Java", terms: ["java", "quarkus", "spring"] },
  { id: "dotnet", label: ".NET", terms: [".net", "c#", "asp.net", "blazor"] },
  { id: "python", label: "Python", terms: ["python", "fastapi", "flask", "django"] },
  { id: "react", label: "React", terms: ["react"] },
];

const matchesStack = (project, stack) =>
  stack.terms.length === 0 ||
  project.technologies.some((tech) => stack.terms.some((term) => tech.toLowerCase().startsWith(term)));

function Projects() {
  const [stackId, setStackId] = useState("all");
  const activeStack = STACKS.find((stack) => stack.id === stackId) ?? STACKS[0];
  const counts = useMemo(
    () => Object.fromEntries(STACKS.map((stack) => [stack.id, projects.filter((p) => matchesStack(p, stack)).length])),
    []
  );
  const visibleProjects = projects.filter((project) => matchesStack(project, activeStack));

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

        <div role="group" aria-label="Filter projects by stack" className="mb-8 flex flex-wrap items-center gap-2">
          <span className="mr-2 text-sm font-bold text-ink">Show</span>
          {STACKS.map((stack) => {
            const isActive = stack.id === stackId;
            const isEmpty = counts[stack.id] === 0;
            return (
              <button
                key={stack.id}
                type="button"
                aria-pressed={isActive}
                disabled={isEmpty}
                title={isEmpty ? `No ${stack.label} projects listed yet` : undefined}
                onClick={() => setStackId(stack.id)}
                className={`inline-flex min-h-[44px] items-center gap-2 border-2 px-4 text-sm font-bold transition-colors ${FOCUS_RING} ${
                  isActive
                    ? "border-ink bg-ink text-paper"
                    : isEmpty
                      ? "border-line text-muted cursor-not-allowed"
                      : "border-ink text-ink hover:bg-ink hover:text-paper"
                }`}
              >
                {stack.label}
                <span className={`tabular-nums ${isActive ? "text-paper/70" : "text-muted"}`}>{counts[stack.id]}</span>
              </button>
            );
          })}
        </div>
        <p className="sr-only" aria-live="polite">
          Showing {visibleProjects.length} {activeStack.id === "all" ? "" : activeStack.label} {visibleProjects.length === 1 ? "project" : "projects"}
        </p>

        <motion.div
          key={stackId}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {visibleProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export default Projects;