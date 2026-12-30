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

  // href is where the card opens: the issuer's verify page when there is one, else the certificate image.
  const certifications = [
    {
      title: "New Relic Verified Foundation",
      issuer: "New Relic",
      date: "December 2026",
      note: "Valid until December 2028",
      image: "/certificates/new-relic-verified-foundation.png",
      aspect: "aspect-[792/612]",
      href: "https://credentials.newrelic.com/4854f0be-3bfb-48a8-9322-641aa441544b",
      linkLabel: "Verify credential",
    },
    {
      title: "New Relic Verified APM Practitioner",
      issuer: "New Relic",
      date: "December 2026",
      note: "Six exams",
      image: "/certificates/new-relic-verified-apm-practitioner.png",
      aspect: "aspect-[842/595]",
      href: "https://credentials.newrelic.com/118d09f3-acb0-4447-b69b-cb93d8f32ecf",
      linkLabel: "Verify credential",
    },
    {
      title: "African Language Data Curation",
      issuer: "Tonative Data Academy",
      date: "December 2026",
      note: "Six-week course",
      image: "/certificates/tonative-african-language-data-curation.png",
      aspect: "aspect-[2000/1414]",
      href: "/certificates/tonative-african-language-data-curation.png",
      linkLabel: "View certificate",
    },
  ];

  // The six exams behind the APM Practitioner credential, each with its verify page.
  const apmBadges = [
    {
      title: "APM Foundations",
      image: "/certificates/new-relic-apm-foundations-badge.png",
      href: "https://credentials.newrelic.com/1b1c1058-3e33-420b-af93-3694cb8d59b3",
    },
    {
      title: "Full-Stack Observability Practices",
      image: "/certificates/new-relic-fso-practices-badge.png",
      href: "https://www.credential.net/bbfde3f8-64c0-463f-a097-d250aee9b21a",
    },
    {
      title: "Managing Agent Data",
      image: "/certificates/new-relic-managing-agent-data-badge.png",
      href: "https://www.credential.net/d38a1cfb-8a15-479d-bcc6-a45c1f4b65ce",
    },
    {
      title: "Visualizing Insights",
      image: "/certificates/new-relic-visualizing-insights-badge.png",
      href: "https://www.credential.net/bd96f0c9-b240-4575-bff4-2f20e67d6c4b",
    },
    {
      title: "AI Monitoring for APM",
      image: "/certificates/new-relic-ai-monitoring-badge.png",
      href: "https://www.credential.net/e07962ad-f4cb-41d2-ac55-67fda91836f8",
    },
    {
      title: "eBPF APM Basics",
      image: "/certificates/new-relic-ebpf-apm-basics-badge.png",
      href: "https://www.credential.net/0b107003-fb10-4bfb-8134-a4019168ed8a",
    },
  ];

  const renderCert = (cert) => (
    <a
      key={cert.title}
      href={cert.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group block ${PANEL} ${PANEL_HOVER} ${FOCUS_RING}`}
    >
      <div className="bg-plate p-2.5">
        <img
          src={cert.image}
          alt={`${cert.title} certificate from ${cert.issuer}`}
          loading="lazy"
          className={`block w-full ${cert.aspect} object-cover`}
        />
      </div>
      <div className="p-6">
        <h4 className="font-display text-xl font-extrabold text-ink">{cert.title}</h4>
        <p className="font-semibold text-muted">{cert.issuer}</p>
        <p className="text-sm text-muted mt-1">
          {cert.note} · {cert.date}
        </p>
        <p className="mt-4 text-sm font-bold text-ink underline underline-offset-4 decoration-2 group-hover:decoration-signal">
          {cert.linkLabel}
        </p>
      </div>
    </a>
  );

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
          {renderCert(certifications[0])}

          {renderCert(certifications[1])}

          <div className={`${PANEL} p-6 md:p-8 md:col-span-2`}>
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-6">
              <h4 className="font-display text-xl font-extrabold text-ink">The six exams behind APM Practitioner</h4>
              <p className="font-semibold text-muted">Observability Associate badges · December 2026</p>
            </div>
            <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
              {apmBadges.map((badge) => {
                const body = (
                  <>
                    <img
                      src={badge.image}
                      alt={`New Relic Verified ${badge.title} badge, Observability Associate`}
                      loading="lazy"
                      width="400"
                      height="400"
                      className="mx-auto w-24 h-24 object-contain"
                    />
                    <span className="mt-3 block text-center text-sm font-bold text-ink leading-tight">
                      {badge.title}
                    </span>
                    {badge.href && (
                      <span className="mt-1 block text-center text-xs font-bold text-ink underline underline-offset-4 decoration-2 group-hover:decoration-signal">
                        Verify
                      </span>
                    )}
                  </>
                );
                return (
                  <li key={badge.title}>
                    {badge.href ? (
                      <a
                        href={badge.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group block ${FOCUS_RING}`}
                      >
                        {body}
                      </a>
                    ) : (
                      body
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {renderCert(certifications[2])}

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
