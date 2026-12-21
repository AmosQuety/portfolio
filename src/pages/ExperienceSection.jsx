import { usePortfolio } from "../context/PortfolioContext";
import { Bullet, SectionHeading, SIGNAL_TAG, TAG } from "../components/editorial";

const ExperienceSection = () => {
  const { activeLens } = usePortfolio();
  const isEngineerMode = activeLens === 'engineer';
  
  const experiences = [
    {
      role: "Software Engineer",
      company: "Uganda Revenue Authority (URA)",
      period: "May 2026 - Present",
      highlights: [
        "Backend and enterprise Java development in the Information Technology and Innovations (ITI) department.",
      ],
    },
    {
      role: "Independent Software Engineer",
      company: "Freelance & Open Source", // Professional way to say "Gigs & Personal Projects"
      period: "Sept 2025 - Present",
      highlights: [
        "Architecting production-grade SaaS platforms like Prism AI, integrating Biometric Security and RAG pipelines.",
        "Delivering freelance web solutions for local clients with a focus on offline-first architectures and 'Constraint-First' engineering.",
      ],
    },
    {
      role: "Site Verification & Reporting Engineer",
      company: "Hammer Uganda",
      period: "July 2025 - Sept 2025",
      highlights: [
        "Analyzed drive test log files from field measurements to generate precise SSV (Single Site Verification) reports.",
        "Evaluated and optimized network KPI performances across multiple generations (2G/3G/4G/5G).",
      ],
    },
    {
      role: "Full Stack Developer Intern",
      company: "John Vince Engineering",
      period: "June 2024 - July 2024",
      highlights: [
        "Developed HostelEase (React, Node.js, MongoDB) booking system used by 500+ students",
        "Reduced manual registration efforts by 50% with secure auth and real-time availability filters",
      ],
    },
    {
      role: "Software Developer Intern",
      company: "CAMTech Uganda",
      period: "Sept 2023 - Oct 2023",
      highlights: [
        "Built health-focused voicebot (Python, ESP32, ChatGPT API) enabling 100+ users to access health info via touchless voice queries",
        "Led cross-functional team as Project Manager, delivering the MVP on time",
      ],
    },
    {
      role: "Software Contributor",
      company: "Ment-Well Hackathon",
      period: "October 2023",
      highlights: [
        "Prototyped mental health chatbot with AI/Conversational UI in team sprint",
        "Implemented natural language processing for user interactions",
      ],
    },
    {
      role: "Leadership & Volunteering",
      company: "St. Luke's Chapel",
      period: "2023 - 2024",
      highlights: [
        "Mentored 20+ members and coordinated outreach programs",
        "Organized tech skills workshops for community youth",
      ],
    },
  ];

  return (
    <div className="w-full py-12 md:py-20">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Experience"
          index="03"
          kicker="My journey through impactful roles and contributions"
        />

        <ol className="border-b border-line">
          {experiences.map((exp) => {
            const isCurrent = /present/i.test(exp.period);
            return (
              <li
                key={`${exp.company}-${exp.period}`}
                className="grid gap-4 border-t border-line py-8 md:grid-cols-12 md:gap-10"
              >
                <div className="md:col-span-4">
                  <p className="text-sm font-semibold text-muted">{exp.period}</p>
                  <h3 className="mt-2 font-display text-2xl md:text-[28px] font-extrabold leading-tight tracking-[-0.02em] text-ink">
                    {exp.role}
                  </h3>
                  <p className="mt-1 text-lg font-semibold text-ink">{exp.company}</p>
                  {isCurrent && <span className={`${SIGNAL_TAG} mt-3`}>Current</span>}
                </div>

                <ul className="space-y-3 md:col-span-8 md:pt-7">
                  {exp.highlights.map((highlight) => (
                    <Bullet key={highlight}>
                      {isEngineerMode ? highlight : highlight.replace(/\(.*\)/, "")}
                    </Bullet>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>

        {/* Technologies list */}
        <div className="mt-16">
          <h3 className="font-display text-xl font-extrabold text-ink mb-5">
            Technologies I&apos;ve worked with
          </h3>
          <ul className="flex flex-wrap gap-2 max-w-4xl">
            {[
              "Python",
              "React",
              "Node.js",
              "MongoDB",
              "JavaScript",
              "TypeScript",
              "Java (Quarkus)",
              ".NET",
              "Flask",
              "Firebase",
              "AWS",
              "Docker",
              "Git",
              "TensorFlow",
              "REST APIs",
              "React Native",
              "Tailwind CSS",
            ].map((tech) => (
              <li key={tech} className={TAG}>
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ExperienceSection;
