import { useState } from "react";
import { usePortfolio } from "../context/PortfolioContext";
import { motion } from "framer-motion";
import { SectionHeading, SECONDARY_BUTTON } from "../components/editorial";
import Education from "./Education";

const About = () => {
  const { activeLens } = usePortfolio();
  const profileImageUrl = "/about-headshot.jpg";
  const [isExpanded, setIsExpanded] = useState(false);

  const isResilientMode = activeLens === 'resilient';
  const isEngineerMode = activeLens === 'engineer';

  return (
    <div className="text-ink py-12 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto">
        <SectionHeading title="Who I am" index="01" />

        <div className="flex flex-col md:flex-row gap-10 md:gap-12 lg:gap-16 items-start">
          {/* Profile Image */}
          <div className="w-full md:w-2/5 lg:w-1/3 flex-shrink-0">
            <div className="w-full max-w-sm mx-auto md:max-w-none aspect-[3/4] overflow-hidden bg-plate p-2.5">
              <img
                src={profileImageUrl}
                alt="Nabasa Amos(Amos Quety)"
                width="1050"
                height="1400"
                className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="w-full md:w-3/5 lg:w-2/3">
            <div className="space-y-6 text-base sm:text-lg text-ink leading-relaxed max-w-[42rem]">

              <p className="font-display text-2xl sm:text-3xl font-bold leading-snug tracking-[-0.01em]">
                Hi, I'm <span className="bg-signal px-1 text-[#111]">Amos</span>. I build software that helps people get things done, especially when the situation is difficult.
              </p>

              <p>
                {isEngineerMode
                  ? "My focus is on making sure apps don't break when the internet is slow or the hardware is old. I like the challenge of building for the real world, not just for high-end offices."
                  : "I don't just care about the code; I care about the people using it. I've seen how a simple tool—like a WhatsApp bot or a basic soil sensor—can change a person's day or even their life."}
              </p>

              {activeLens === 'recruiter' && (
                <p className="text-muted italic">
                  "I grew up watching my parents deal with 'bad harvests' and seeing neighbors struggle to find basic info. That’s why I build things that work where it matters most."
                </p>
              )}

              {isExpanded ? (
                <div className="space-y-6 pt-4 animate-fadeIn">
                  <p>
                    Take my final year project: a Recommendation System for farmers. The hardest part wasn't the AI—it was the fact that sensors in the field lose connection all the time. I built it to handle that mess, so farmers could still get advice even when the internet flickered.
                  </p>

                  <div className="p-5 bg-surface border-l-4 border-ink">
                    <p className="text-sm">
                      <span className="font-bold">The Popcorn Lesson:</span> Before I was a developer, I ran a popcorn business. When it got too busy, I didn't buy fancy software. I just built a simple WhatsApp reservation system. It cut my lost sales by 40% and made my customers feel like VIPs. It taught me that <span className="font-semibold">simple, smart solutions create the most value.</span>
                    </p>
                  </div>

                  <p>
                    Today I work as a software engineer, and I keep building my own projects on the side with the same "people-first" mindset. My long-term goal is to build tech that creates thousands of jobs and helps communities that the rest of the world often overlooks.
                  </p>
                </div>
              ) : (
                <p className="text-muted text-base">
                  My goal is to find smart, simple ways to solve big problems...
                </p>
              )}

              {!isResilientMode && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  onClick={() => setIsExpanded(!isExpanded)}
                  aria-expanded={isExpanded}
                  className={`mt-2 group ${SECONDARY_BUTTON}`}
                >
                  {isExpanded ? "Show Less" : "Read My Story"}
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </motion.button>
              )}
            </div>
          </div>
        </div>

        {/* Education and certifications live here now, so the page has one "about me" section. */}
        <div id="education" className="mt-16 md:mt-20 scroll-mt-16">
          <Education embedded />
        </div>
      </div>
    </div>
  );
};

export default About;