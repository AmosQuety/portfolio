// Commands for the System Console. Each command gets a small context object with the
// actions it may take, and returns the lines to print. Lines are plain objects:
//   { type: "out", text }            normal output
//   { type: "card", lines: [...] }   a block of preformatted lines (whoami)
//   { type: "links", items: [{ label, href }] }
import { projects } from "../../data/projects";
import { caseStudies } from "../../data/caseStudies";

export const RESUME_HREF = "/Nabasa_Amos_CV.pdf";

const EMAIL = "amosnabasa4@gmail.com";
const CONTACT_LINKS = [
  { label: `Email: ${EMAIL}`, href: `mailto:${EMAIL}` },
  { label: "GitHub: github.com/AmosQuety", href: "https://github.com/AmosQuety" },
  { label: "LinkedIn: linkedin.com/in/nabasa-amos", href: "https://linkedin.com/in/nabasa-amos" },
];

const SKILL_GROUPS = [
  ["Java", "Java (Quarkus)"],
  [".NET", ".NET"],
  ["Python", "Python, FastAPI, Flask, TensorFlow, Pandas, NumPy, Scikit-learn"],
  ["React", "React, React Native, TypeScript, Tailwind CSS, Electron"],
  ["Also", "Node.js, Express, GraphQL, PostgreSQL, MongoDB, Redis, Docker, AWS"],
];

// What each lens changes on the page, so the console can say so: the change happens behind it.
const LENS_EFFECTS = {
  recruiter: "The page shows the short, results-first version of each section.",
  engineer: "Project cards now show architecture diagrams and full tech details, and a code review section appears.",
  resilient: "The page drops animations and heavy media, as it would on a slow connection.",
};

const out = (text) => ({ type: "out", text });
const slugOf = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, "");

const findProject = (name) => {
  const key = slugOf(name);
  if (!key) return null;
  return (
    projects.find((p) => slugOf(p.title) === key) ||
    projects.find((p) => slugOf(p.title).startsWith(key)) ||
    projects.find((p) => slugOf(p.title).includes(key)) ||
    null
  );
};

const findStudy = (name) => {
  const key = slugOf(name);
  if (!key) return null;
  return caseStudies.find((s) => slugOf(s.slug) === key || slugOf(s.title).startsWith(key)) || null;
};

export const HELP_LINES = [
  "Commands (a leading slash also works, e.g. /help):",
  "  help, ls          show this list",
  "  whoami            a short summary of Amos",
  "  projects          list projects; open <name> to read one",
  "  skills            stack grouped by Java, .NET, Python and React",
  "  contact           email, GitHub and LinkedIn",
  "  cv                download the CV",
  "  ask <question>    ask the site's AI assistant",
  "  theme [light|dark]  switch the site's colours",
  "  lens [recruiter|engineer|resilient]  change how the page reads",
  "  contrast          high contrast on or off",
  "  amos, version, clear, fullscreen, exit",
  "Tips: ↑ and ↓ bring back past commands, Tab completes.",
];

// Names offered by Tab completion.
export const COMMAND_NAMES = [
  "help", "ls", "whoami", "projects", "open", "skills", "contact", "cv", "ask",
  "theme", "lens", "contrast", "amos", "version", "clear", "fullscreen", "exit",
];

export const ARGUMENT_CHOICES = {
  lens: ["recruiter", "engineer", "resilient"],
  theme: ["light", "dark"],
  open: [...new Set([...caseStudies.map((s) => s.slug), ...projects.map((p) => slugOf(p.title))])],
};

/**
 * Runs one command. ctx provides: activeLens, setActiveLens, isHighContrast, toggleHighContrast,
 * theme, toggleTheme, isMaximized, setIsMaximized, close, clear, navigate, openUrl, download, ask.
 * Returns an array of lines to print (empty for commands that print nothing).
 */
export const runCommand = (rawInput, ctx) => {
  const words = rawInput.trim().replace(/^\/+/, "").split(/\s+/);
  const command = words[0].toLowerCase();
  const rest = words.slice(1).join(" ");
  const arg = (words[1] || "").toLowerCase();

  switch (command) {
    case "help":
    case "ls":
    case "list":
    case "dir":
    case "?":
      return HELP_LINES.map(out);

    case "clear":
      ctx.clear();
      return [];

    case "exit":
      ctx.close();
      return [];

    case "version":
      return [out("NABASA-OS v2.6.0-stable. Built with React 18, Vite and Tailwind CSS; the AI assistant runs on the Gemini API.")];

    case "amos":
      return [out("Nabasa Amos: Software Engineer. Focus: Resilient AI & Constraint-First Engineering.")];

    case "whoami":
      return [
        {
          type: "card",
          lines: [
            "nabasa@portfolio",
            "----------------",
            "Name:      Nabasa Amos (Amos Quety)",
            "Role:      Software Engineer, Uganda Revenue Authority (May 2026 - present)",
            "Based in:  Uganda",
            "Focus:     Resilient AI and constraint-first engineering",
            "Stack:     Java (Quarkus) · .NET · Python · React · Node.js",
            "Education: BSc Software Engineering, Mbarara University of Science and Technology",
            "Certified: New Relic Verified Foundation; New Relic APM Foundations and",
            "           Full-Stack Observability Practices (Dec 2026)",
            "           African Language Data Curation, Tonative Data Academy (Dec 2026)",
            "Site:      nabasa-amos.netlify.app",
          ],
        },
      ];

    case "projects": {
      const lines = projects.map((p) => {
        const study = p.caseStudy ? "  [case study]" : "";
        return out(`  ${p.title.padEnd(18)} ${p.technologies.slice(0, 3).join(", ")}${study}`);
      });
      const dataset = caseStudies.find((s) => s.slug === "rukiga-yoruba-dataset");
      if (dataset) lines.push(out(`  ${"Rukiga-Yoruba".padEnd(18)} Dataset${"  [case study]"}`));
      return [out(`${lines.length} projects. Type "open <name>" to read one, e.g. open xemora.`), ...lines];
    }

    case "open": {
      if (!rest) return [out('Usage: open <project>, e.g. open xemora. Type "projects" for the list.')];
      const study = findStudy(rest) || (findProject(rest)?.caseStudy && findStudy(findProject(rest).caseStudy));
      if (study) {
        ctx.navigate(`/work/${study.slug}`);
        ctx.close();
        return [out(`Opening the ${study.title} case study...`)];
      }
      const project = findProject(rest);
      if (project) {
        const href = project.liveLink || project.githubLink;
        if (!href) return [out(`${project.title} has no public link yet.`)];
        ctx.openUrl(href);
        return [out(`${project.title} has no case study yet, so I opened its link in a new tab.`)];
      }
      return [out(`No project called "${rest}". Type "projects" for the list.`)];
    }

    case "skills":
      return [
        out("Skills by stack:"),
        ...SKILL_GROUPS.map(([group, items]) => out(`  ${group.padEnd(7)} ${items}`)),
      ];

    case "contact":
      return [out("Reach Amos here:"), { type: "links", items: CONTACT_LINKS }];

    case "cv":
    case "resume":
      ctx.download(RESUME_HREF, "Nabasa_Amos_CV.pdf");
      return [out("Downloading Nabasa_Amos_CV.pdf...")];

    case "theme": {
      const wanted = arg || (ctx.theme === "light" ? "dark" : "light");
      if (!["light", "dark"].includes(wanted)) return [out("Usage: theme [light|dark]")];
      if (wanted === ctx.theme) return [out(`The site is already in ${wanted} mode.`)];
      ctx.toggleTheme();
      return [out(`Switched the site to ${wanted} mode.`)];
    }

    case "lens":
      if (LENS_EFFECTS[arg]) {
        ctx.setActiveLens(arg);
        return [out(`Lens set to ${arg}. ${LENS_EFFECTS[arg]} Press Esc to close the console and see it.`)];
      }
      return [out(`Current lens: ${ctx.activeLens}. Usage: lens [recruiter|engineer|resilient]`)];

    case "contrast":
      ctx.toggleHighContrast();
      return [
        out(
          ctx.isHighContrast
            ? "High contrast is now off."
            : 'High contrast is now on: black background, white text, yellow accents. Type "contrast" again to turn it off.'
        ),
      ];

    case "ask": {
      if (!rest) return [out("Usage: ask <question>, e.g. ask what is Xemora?")];
      const handled = ctx.ask(rest);
      if (!handled) return [out("The AI assistant is on the home page. Go back there and try again.")];
      ctx.close();
      return [out("Sent to the AI assistant. Its answer opens in the chat window.")];
    }

    case "fullscreen":
      ctx.setIsMaximized(!ctx.isMaximized);
      return [out(ctx.isMaximized ? "Window mode activated." : "Full-screen mode activated.")];

    case "matrix":
      return [out("Wake up, Neo... The Matrix has you.")];

    default:
      return [out(`Command not found: ${command}. Type "help" for the list.`)];
  }
};

// Tab completion: completes the command, or its first argument where there is a fixed list.
export const completeInput = (value) => {
  const trimmedStart = value.replace(/^\s+/, "");
  const slash = trimmedStart.startsWith("/") ? "/" : "";
  const body = trimmedStart.slice(slash.length);
  const parts = body.split(/\s+/);
  if (parts.length === 1) {
    const matches = COMMAND_NAMES.filter((name) => name.startsWith(parts[0].toLowerCase()));
    if (matches.length === 1) return { value: `${slash}${matches[0]} `, matches };
    return { value, matches };
  }
  const choices = ARGUMENT_CHOICES[parts[0].toLowerCase()];
  if (!choices || parts.length > 2) return { value, matches: [] };
  const matches = choices.filter((choice) => choice.startsWith(parts[1].toLowerCase()));
  if (matches.length === 1) return { value: `${slash}${parts[0]} ${matches[0]}`, matches };
  return { value, matches };
};
