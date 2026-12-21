import PropTypes from "prop-types";

export const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-ink";
const PRIMARY_BUTTON = `inline-flex min-h-[48px] items-center px-6 font-bold bg-ink text-paper hover:bg-ink/85 transition-colors ${FOCUS_RING}`;
const SECONDARY_BUTTON = `inline-flex min-h-[48px] items-center px-6 font-bold border-2 border-ink text-ink hover:bg-ink hover:text-paper transition-colors ${FOCUS_RING}`;

// All slides share one grid cell, so the hero grows to fit the tallest slide (no clipping on
// phones) and only opacity changes between them.
const slideClass = (isActive) =>
  `[grid-area:1/1] transition-opacity duration-700 motion-reduce:transition-none ${
    isActive ? "opacity-100 visible" : "opacity-0 invisible"
  }`;

const inactiveProps = (isActive) => (isActive ? {} : { "aria-hidden": true, inert: "" });

export const IntroSlide = ({ isActive, showRecruiterFacts, resumeHref }) => (
  <div
    role="group"
    aria-roledescription="slide"
    aria-label="Introduction"
    className={`${slideClass(isActive)} flex flex-col justify-end pb-4`}
    {...inactiveProps(isActive)}
  >
    <h1 className="font-display font-extrabold text-ink text-[clamp(64px,10.5vw,168px)] leading-[0.86] tracking-[-0.04em]">
      Nabasa
      <br />
      Amos
    </h1>
    <p className="mt-6 max-w-[34rem] text-lg md:text-xl leading-relaxed text-ink">
      Software engineer at the Uganda Revenue Authority. I build software that keeps working on slow networks, cheap phones and bad days.
    </p>
    {showRecruiterFacts && (
      <p className="mt-4 text-sm font-medium text-muted">
        3+ years building · Resilient AI systems · MUST Software Engineering graduate
      </p>
    )}
    <div className="mt-8 flex flex-wrap gap-3">
      <a href="#projects" className={PRIMARY_BUTTON}>
        See my work
      </a>
      <a href={resumeHref} download className={SECONDARY_BUTTON}>
        Get resume
      </a>
    </div>
  </div>
);

IntroSlide.propTypes = {
  isActive: PropTypes.bool.isRequired,
  showRecruiterFacts: PropTypes.bool.isRequired,
  resumeHref: PropTypes.string.isRequired,
};

const Screenshot = ({ project, showImage }) => (
  <figure className="bg-plate p-2.5">
    <figcaption className="flex h-8 items-center px-2 text-[13px] text-muted">{project.hero.host}</figcaption>
    {showImage ? (
      <img
        src={project.image}
        alt={`${project.title} screenshot`}
        loading="lazy"
        decoding="async"
        className="block aspect-[16/9] w-full object-cover object-left-top"
      />
    ) : (
      <div className="grid aspect-[16/9] w-full place-items-center bg-paper text-sm text-muted">
        Screenshot hidden while Data Saver is on
      </div>
    )}
  </figure>
);

Screenshot.propTypes = {
  project: PropTypes.object.isRequired,
  showImage: PropTypes.bool.isRequired,
};

export const ProjectSlide = ({ project, label, isActive, showImage }) => (
  <div
    role="group"
    aria-roledescription="slide"
    aria-label={label}
    className={`${slideClass(isActive)} grid content-center gap-8 py-10 md:grid-cols-12 md:items-center md:gap-14 md:px-14`}
    {...inactiveProps(isActive)}
  >
    <div className="md:col-span-5">
      <p className="text-[15px] font-semibold text-muted">{project.hero.kind}</p>
      <h2 className="mt-2 font-display font-extrabold text-ink text-[clamp(40px,4.6vw,72px)] leading-[0.92] tracking-[-0.03em]">
        {project.title}
      </h2>
      <p className="mt-5 max-w-[30rem] text-lg leading-relaxed text-ink">{project.hero.line}</p>
      <p className="mt-4 text-[15px] text-muted">{project.hero.detail}</p>
      <div className="mt-7 flex flex-wrap gap-3">
        {project.liveLink && (
          <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className={PRIMARY_BUTTON}>
            {project.hero.primaryLabel}
          </a>
        )}
        {project.githubLink && (
          <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className={SECONDARY_BUTTON}>
            Source code
          </a>
        )}
      </div>
    </div>
    <div className="md:col-span-7">
      <Screenshot project={project} showImage={showImage} />
    </div>
  </div>
);

ProjectSlide.propTypes = {
  project: PropTypes.object.isRequired,
  label: PropTypes.string.isRequired,
  isActive: PropTypes.bool.isRequired,
  showImage: PropTypes.bool.isRequired,
};
