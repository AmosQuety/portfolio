import { useEffect } from "react";
import PropTypes from "prop-types";
import { Link, useParams } from "react-router-dom";
import { FaArrowLeft, FaMoon, FaSun } from "react-icons/fa";
import { caseStudies, findCaseStudy } from "../../data/caseStudies";
import { usePortfolio } from "../../context/PortfolioContext";
import { Bullet, FOCUS_RING, PRIMARY_BUTTON, SECONDARY_BUTTON, TAG } from "../../components/editorial";

const SITE_TITLE = "Nabasa Amos";

const TopBar = () => {
  const { theme, toggleTheme } = usePortfolio();
  const ThemeIcon = theme === "light" ? FaMoon : FaSun;
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-8">
        <a href="/#projects" className={`inline-flex min-h-[44px] items-center gap-2 font-bold text-ink ${FOCUS_RING}`}>
          <FaArrowLeft aria-hidden="true" /> All work
        </a>
        <span className="font-display font-extrabold text-ink">{SITE_TITLE}</span>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
          className={`grid h-11 w-11 place-items-center border-2 border-ink text-ink hover:bg-ink hover:text-paper transition-colors ${FOCUS_RING}`}
        >
          <ThemeIcon aria-hidden="true" />
        </button>
      </div>
    </header>
  );
};

const Section = ({ heading, body = [], points = [] }) => (
  <section className="grid gap-4 border-t border-line py-10 md:grid-cols-12 md:gap-10">
    <h2 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-ink md:col-span-4">{heading}</h2>
    <div className="space-y-4 text-lg leading-relaxed text-ink md:col-span-8">
      {body.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {points.length > 0 && (
        <ul className="space-y-3 text-base">
          {points.map((point) => (
            <Bullet key={point}>{point}</Bullet>
          ))}
        </ul>
      )}
    </div>
  </section>
);

Section.propTypes = {
  heading: PropTypes.string.isRequired,
  body: PropTypes.arrayOf(PropTypes.string),
  points: PropTypes.arrayOf(PropTypes.string),
};

const OtherStudies = ({ currentSlug }) => (
  <nav aria-label="Other case studies" className="border-t-2 border-ink py-10">
    <h2 className="font-display text-xl font-extrabold text-ink mb-4">More case studies</h2>
    <ul className="grid gap-3 sm:grid-cols-3">
      {caseStudies
        .filter((study) => study.slug !== currentSlug)
        .map((study) => (
          <li key={study.slug}>
            <Link
              to={`/work/${study.slug}`}
              className={`block h-full border border-line bg-surface p-4 transition-colors hover:border-ink ${FOCUS_RING}`}
            >
              <span className="block text-sm text-muted">{study.kind}</span>
              <span className="mt-1 block font-display text-lg font-extrabold text-ink">{study.title}</span>
            </Link>
          </li>
        ))}
    </ul>
  </nav>
);

OtherStudies.propTypes = {
  currentSlug: PropTypes.string.isRequired,
};

const CaseStudyPage = () => {
  const { slug } = useParams();
  const study = findCaseStudy(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = study ? `${study.title} | ${SITE_TITLE}` : `Case study not found | ${SITE_TITLE}`;
  }, [study]);

  if (!study) {
    return (
      <div className="min-h-screen bg-paper text-ink">
        <TopBar />
        <main className="mx-auto max-w-5xl px-4 py-20 sm:px-8">
          <h1 className="font-display text-4xl font-extrabold">That case study isn&apos;t here.</h1>
          <a href="/#projects" className={`mt-8 ${PRIMARY_BUTTON}`}>
            See all work
          </a>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <TopBar />
      <main className="mx-auto max-w-5xl px-4 sm:px-8">
        <header className="py-12 md:py-16">
          <p className="text-[15px] font-semibold text-muted">
            {study.kind} · {study.period}
          </p>
          <h1 className="mt-3 font-display font-extrabold text-ink text-[clamp(40px,7vw,88px)] leading-[0.92] tracking-[-0.035em]">
            {study.title}
          </h1>
          <p className="mt-6 max-w-[44rem] text-xl leading-relaxed text-ink">{study.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {study.links.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={index === 0 ? PRIMARY_BUTTON : SECONDARY_BUTTON}
              >
                {link.label}
              </a>
            ))}
          </div>
        </header>

        {study.facts.length > 0 && (
          <dl className="grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-4">
            {study.facts.map((fact) => (
              <div key={fact.label} className="bg-paper p-5">
                <dt className="text-sm text-muted">{fact.label}</dt>
                <dd className="mt-1 font-display text-2xl font-extrabold text-ink break-words">{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <figure className="my-10 bg-plate p-2.5">
          <img src={study.image} alt={study.imageAlt} className="block w-full" loading="lazy" decoding="async" />
        </figure>

        {study.sections.map((section) => (
          <Section key={section.heading} {...section} />
        ))}

        <section className="border-t border-line py-10">
          <h2 className="sr-only">Stack</h2>
          <ul className="flex flex-wrap gap-2">
            {study.stack.map((item) => (
              <li key={item} className={TAG}>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <OtherStudies currentSlug={study.slug} />
      </main>
    </div>
  );
};

export default CaseStudyPage;
