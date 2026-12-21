function Education() {
  const education = [
    {
      institution: "Mbarara University of Science and Technology",
      degree: "Bachelor of Science in Software Engineering",
      period: "2021 - 2025",
      details: [
        "Specialized in full-stack development, AI fundamentals, and agile project management",
        "Final Year Project: Crop and Fertilizer Recommendation System (IoT & ML)",
        "Key coursework: Distributed Systems, Human-Computer Interaction, Data Structures",
      ],
      logo: "/must.png", // Assuming you have a logo image in public folder
    },
  ];

  const certifications = [
    {
      title: "African Language Data Curation",
      issuer: "Tonative Data Academy",
      date: "December 2026",
      note: "Six-week course",
      image: "/certificates/tonative-african-language-data-curation.png",
    },
  ];

  return (
    <section
      id="education"
      className="py-12 md:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-paper/50"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center text-light-green-800 dark:text-light-green-500 uppercase tracking-widest font-['Geist']">
          Education
        </h2>

        <div className="space-y-8 md:space-y-10">
          {education.map((edu) => (
            <div
              key={edu.institution}
              className="group relative bg-surface/70 hover:bg-surface/90 p-6 md:p-8 rounded-2xl shadow-xl border-l-4 border-light-green-500 transition-all duration-300 hover:shadow-2xl overflow-hidden"
            >
              {/* Optional decorative element */}
              <div className="absolute -right-10 -top-10 w-32 h-32 bg-light-green-500/10 rounded-full group-hover:bg-light-green-500/20 transition-all duration-500"></div>

              <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  {/* Institution Logo - optional */}
                  {edu.logo && (
                    <div className="w-20 h-20 flex-shrink-0 rounded-lg bg-ink/5 p-2 flex items-center justify-center">
                      <img
                        src={edu.logo}
                        alt={`${edu.institution} logo`}
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                  )}

                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                      <h3 className="text-2xl md:text-3xl font-bold text-ink">
                        {edu.degree}
                      </h3>
                      <span className="inline-block px-3 py-1 bg-light-green-500/20 text-light-green-800 dark:text-light-green-400 rounded-full text-sm font-medium">
                        {edu.period}
                      </span>
                    </div>

                    <p className="text-lg font-medium text-light-green-800 dark:text-light-green-400 mb-4">
                      {edu.institution}
                    </p>

                    <ul className="space-y-3">
                      {edu.details.map((detail) => (
                        <li key={detail} className="flex items-start">
                          <svg
                            className="w-5 h-5 text-light-green-700 dark:text-light-green-500 mt-0.5 mr-2 flex-shrink-0"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          <span className="text-ink">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <h3 className="text-2xl sm:text-3xl font-bold mt-16 mb-8 text-center text-light-green-800 dark:text-light-green-500 uppercase tracking-widest font-['Geist']">
          Certifications
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {certifications.map((cert) => (
            <a
              key={cert.title}
              href={cert.image}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-surface/70 hover:bg-surface/90 rounded-2xl shadow-xl border-l-4 border-light-green-500 overflow-hidden transition-all duration-300 hover:shadow-2xl"
            >
              <img
                src={cert.image}
                alt={`${cert.title} certificate from ${cert.issuer}`}
                loading="lazy"
                className="w-full aspect-[2000/1414] object-cover"
              />
              <div className="p-6">
                <h4 className="text-xl font-bold text-ink">{cert.title}</h4>
                <p className="text-light-green-800 dark:text-light-green-400 font-medium">
                  {cert.issuer}
                </p>
                <p className="text-sm text-muted mt-1">
                  {cert.note} · {cert.date}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
