import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import { Bullet, FOCUS_RING, PANEL, PANEL_HOVER, SectionHeading, SIGNAL_TAG, TAG } from "../components/editorial";

// Rendered inside the "Who I am" section (About), so it uses a subheading, not a full section heading.
function Education({ embedded = false }) {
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
    <div className={embedded ? "" : "py-12 md:py-16 lg:py-20"}>
      <div className="max-w-7xl mx-auto">
        {embedded ? (
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-ink mb-6">
            Education
          </h3>
        ) : (
          <SectionHeading title="Education" />
        )}

        <div className="space-y-8 md:space-y-10">
          {education.map((edu) => (
            <article
              key={edu.institution}
              className={`${PANEL} p-6 md:p-8`}
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                {edu.logo && (
                  <div className="w-20 h-20 flex-shrink-0 bg-paper border border-line p-2 flex items-center justify-center">
                    <img
                      src={edu.logo}
                      alt={`${edu.institution} logo`}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                )}

                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-2">
                    <h3 className="font-display text-2xl md:text-3xl font-extrabold tracking-[-0.02em] text-ink">
                      {edu.degree}
                    </h3>
                    <span className={`${TAG} self-start`}>{edu.period}</span>
                  </div>

                  <p className="text-lg font-semibold text-muted mb-5">{edu.institution}</p>

                  <ul className="space-y-3">
                    {edu.details.map((detail) => (
                      <Bullet key={detail}>{detail}</Bullet>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>

        <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-ink mt-16 mb-6">
          Certifications
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {certifications.map((cert) => (
            <a
              key={cert.title}
              href={cert.image}
              target="_blank"
              rel="noopener noreferrer"
              className={`group block ${PANEL} ${PANEL_HOVER} ${FOCUS_RING}`}
            >
              <div className="bg-plate p-2.5">
                <img
                  src={cert.image}
                  alt={`${cert.title} certificate from ${cert.issuer}`}
                  loading="lazy"
                  className="block w-full aspect-[2000/1414] object-cover"
                />
              </div>
              <div className="p-6">
                <h4 className="font-display text-xl font-extrabold text-ink">{cert.title}</h4>
                <p className="font-semibold text-muted">{cert.issuer}</p>
                <p className="text-sm text-muted mt-1">
                  {cert.note} · {cert.date}
                </p>
                <p className="mt-4 text-sm font-bold text-ink underline underline-offset-4 decoration-2 group-hover:decoration-signal">
                  View certificate
                </p>
              </div>
            </a>
          ))}

          <Link
            to="/work/rukiga-yoruba-dataset"
            className={`group flex flex-col justify-between ${PANEL} ${PANEL_HOVER} p-6 md:p-8 ${FOCUS_RING}`}
          >
            <div>
              <span className={SIGNAL_TAG}>Capstone project</span>
              <h4 className="mt-5 font-display text-3xl font-extrabold leading-[0.95] tracking-[-0.02em] text-ink">
                Rukiga and Yoruba Short Text and Proverbs
              </h4>
              <p className="mt-4 text-ink/80 leading-relaxed">
                78 original entries in two under-represented African languages, each with an English translation,
                reviewed by a fluent speaker and published on Hugging Face. Built with Jesulewami Kupoluyi for this
                course.
              </p>
            </div>
            <p className="mt-6 font-bold text-ink underline underline-offset-4 decoration-2 group-hover:decoration-signal">
              Read the case study <span aria-hidden="true">→</span>
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}

Education.propTypes = {
  embedded: PropTypes.bool,
};

export default Education;
