import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import HeroScene from "./HeroScene";
import { IntroSlide, ProjectSlide } from "./HeroSlides";
import { SlideArrows, SlideControls } from "./HeroControls";
import { featuredProjects } from "../../data/projects";
import { usePortfolio } from "../../context/PortfolioContext";
import { useConnectivity } from "../../context/ConnectivityContext";

const AUTOPLAY_MS = 8000;
// Module-level so the canvas is not rebuilt on every render.
const SCENE_REGION = { left: 0.03, right: 0.97, top: 0.12, bottom: 0.48 };
const SCENE_DENSITY = 40;
const PROJECT_SLIDE_FADE = 0.28;
const SLIDE_NAMES = ["Intro", ...featuredProjects.map((project) => project.title)];
const RESUME_HREF = "/Nabasa_Amos_CV.pdf";

const reducedMotionQuery = () => window.matchMedia("(prefers-reduced-motion: reduce)");

/**
 * First screen of the site: the name over a live network that reroutes around failures,
 * then the three featured projects. Follows the WAI carousel pattern: one pause control
 * stops both the slides and the animation, and autoplay holds while the visitor hovers or
 * is focused inside it.
 */
const HeroSlideshow = ({ connection }) => {
  const { activeLens, theme, isHighContrast } = usePortfolio();
  const { isLowDataMode } = useConnectivity();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(() => reducedMotionQuery().matches);
  const [isHeld, setIsHeld] = useState(false);

  const slideCount = SLIDE_NAMES.length;
  const goTo = (index) => setActiveIndex((index + slideCount) % slideCount);
  const showNext = () => goTo(activeIndex + 1);
  const showPrevious = () => goTo(activeIndex - 1);

  useEffect(() => {
    if (isPaused || isHeld) return undefined;
    const timer = setTimeout(() => setActiveIndex((index) => (index + 1) % slideCount), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [activeIndex, isPaused, isHeld, slideCount]);

  const keepsStill = isLowDataMode || connection !== "fast" || activeLens === "resilient";
  const isAnimated = !isPaused && !keepsStill;

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") showNext();
    if (event.key === "ArrowLeft") showPrevious();
  };

  const holdIfFocusInside = (event) => setIsHeld(event.currentTarget.contains(event.relatedTarget));

  return (
    <section
      id="top"
      aria-roledescription="carousel"
      aria-label="Introduction and featured projects"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHeld(true)}
      onMouseLeave={() => setIsHeld(false)}
      onFocus={() => setIsHeld(true)}
      onBlur={holdIfFocusInside}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-paper px-5 pt-16 sm:px-[4vw] sm:pt-20"
    >
      <HeroScene
        region={SCENE_REGION}
        density={SCENE_DENSITY}
        fade={activeIndex === 0 ? 1 : PROJECT_SLIDE_FADE}
        animate={isAnimated}
        theme={theme}
        highContrast={isHighContrast}
      />

      <div className="relative grid flex-1" aria-live={isPaused ? "polite" : "off"}>
        <IntroSlide
          isActive={activeIndex === 0}
          showRecruiterFacts={activeLens === "recruiter"}
          resumeHref={RESUME_HREF}
        />
        {featuredProjects.map((project, index) => (
          <ProjectSlide
            key={project.title}
            project={project}
            label={`${index + 2} of ${slideCount}: ${project.title}`}
            isActive={activeIndex === index + 1}
            showImage={!isLowDataMode}
          />
        ))}
      </div>

      <SlideArrows onPrevious={showPrevious} onNext={showNext} />
      <SlideControls
        names={SLIDE_NAMES}
        activeIndex={activeIndex}
        onSelect={goTo}
        isPaused={isPaused}
        onTogglePause={() => setIsPaused((paused) => !paused)}
        caption={
          isAnimated
            ? "When a link drops, traffic reroutes. Drawn live; nothing downloaded."
            : "When a link drops, traffic reroutes around it."
        }
      />
    </section>
  );
};

HeroSlideshow.propTypes = {
  connection: PropTypes.oneOf(["fast", "slow", "offline"]).isRequired,
};

export default HeroSlideshow;
