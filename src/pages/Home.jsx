import About from "./About";
import ExperienceSection from "./ExperienceSection";
import Skills from "./Skills";
import Education from "./Education";
import Projects from "./projects/Projects";
import Articles from "./Articles";
import Header from "../components/Header";
import ConnectivitySlider from "../components/ConnectivitySlider";
import { lazy, Suspense, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { ContactSection } from "./Sections/ContactSection";
import { Learning } from "./CurrentlyLearning/Learning";
import { usePortfolio } from "../context/PortfolioContext";
import CodeReview from "./Sections/CodeReview";
import TransparencyFooter from "../components/TransparencyFooter";
import HeroSlideshow from "../components/hero/HeroSlideshow";

const GeminiConcierge = lazy(() => import("../components/GeminiConcierge"));


const PageSection = ({ id, children, className = "", scrollMarginClass }) => {
  return (
    <section id={id} className={`${className} ${scrollMarginClass}`}>
      {children}
    </section>
  );
};

PageSection.propTypes = {
  id: PropTypes.string.isRequired,
  children: PropTypes.node,
  className: PropTypes.string,
  scrollMarginClass: PropTypes.string,
};

const sections = [
  { id: "about", navText: "ABOUT", Component: About, wrapperClassName: "mt-20 md:mt-32" },
  { id: "education", navText: "EDUCATION", Component: Education, wrapperClassName: "mt-20 md:mt-32" },
  { id: "experience", navText: "EXPERIENCE", Component: ExperienceSection, wrapperClassName: "mt-20 md:mt-32" },
  { id: "skills", navText: "SKILLS", Component: Skills, wrapperClassName: "mt-20 md:mt-32" },
  { id: "projects", navText: "PROJECTS", Component: Projects, wrapperClassName: "mt-20 md:mt-32 py-20" },
  { id: "articles", navText: "ARTICLES", Component: Articles, wrapperClassName: "mt-20 md:mt-32" },
];

const navItems = sections.map((section) => ({
  href: `#${section.id}`,
  text: section.navText,
}));

const SITE_TITLE = "Nabasa Amos (Amos Quety)";
const SCROLL_MARGIN_TOP_CLASS = "scroll-mt-16";

const Home = () => {
  const [connection, setConnection] = useState("fast");
  const { activeLens } = usePortfolio();

  const isResilientMode = activeLens === 'resilient';
  const isEngineerMode = activeLens === 'engineer';

  // Coming back from a case study page (/#projects) should land on that section.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, []);

  return (
    <div className="bg-paper text-ink min-h-screen">
      <Header navItems={navItems} siteTitle={SITE_TITLE} />

      {/* Visual Empathy Overlay for Resilient Lens */}
      {isResilientMode && (
        <div className="fixed inset-0 z-[999] pointer-events-none opacity-[0.03]"
          style={{
            background: `linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), 
                            linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))`,
            backgroundSize: '100% 2px, 3px 100%'
          }}
        />
      )}

      <div className={`transition-all duration-700 ${isResilientMode ? 'grayscale-[0.8] contrast-[1.2]' : ''}`}>
      <HeroSlideshow connection={connection} />

      <main className="px-4 sm:px-8 lg:px-20">
        {/* Passing 'connection' prop to all components in sections */}
        {sections.map(({ id, Component, wrapperClassName }) => (
          <PageSection key={id} id={id} className={wrapperClassName} scrollMarginClass={SCROLL_MARGIN_TOP_CLASS}>
            <Component connection={connection} />
          </PageSection>
        ))}

        {isEngineerMode && <CodeReview />}

        <ContactSection />
        <Learning />

        {/* Simulator moved to bottom-left */}
        <ConnectivitySlider connection={connection} setConnection={setConnection} />
        <Suspense fallback={null}>
          <GeminiConcierge connection={connection} />
        </Suspense>

        <TransparencyFooter siteTitle={SITE_TITLE} />
      </main>
      </div>
    </div>
  );
}

export default Home;