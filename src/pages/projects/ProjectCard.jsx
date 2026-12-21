import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaCode, FaUserShield, FaMobileAlt, FaPlay } from "react-icons/fa";
import PropTypes from "prop-types";
import { useState, useRef, lazy, Suspense } from "react";
import { Link } from "react-router-dom";
const PrismIdentityLab = lazy(() => import("./PrismIdentityLab"));
const PyCodeCommenterSandbox = lazy(() => import("./PyCodeCommenterSandbox"));
const QRCodeSVG = lazy(() => import("qrcode.react").then((module) => ({ default: module.QRCodeSVG })));
import { usePortfolio } from "../../context/PortfolioContext";
import { useConnectivity } from "../../context/ConnectivityContext";
import ArchitectureXRay from "../../components/ArchitectureXRay";
import { FOCUS_RING, PANEL, PANEL_HOVER, PRIMARY_BUTTON, SMALL_BUTTON, TAG } from "../../components/editorial";

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
};

function ProjectCard({ project }) {
  const [showDemo, setShowDemo] = useState(false);
  const { activeLens } = usePortfolio();
  const { isLowDataMode } = useConnectivity();
  const videoRef = useRef(null);
  const IconComponent = project.icon || FaCode;
  const [showQR, setShowQR] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [showSandbox, setShowSandbox] = useState(false);
  // The demo video only downloads once the visitor asks for it.
  const [isVideoRequested, setIsVideoRequested] = useState(false);
  const canPlayVideo = Boolean(project.video) && !isLowDataMode && !videoError;

  const handleMouseEnter = () => {
    if (videoRef.current && !isLowDataMode) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  // In a real scenario, you'd add 'apkLink' to your projects array in Projects.jsx
  // For now, we use your provided link for any title containing "Track" or "Lingo"
  const isMobileApp = project.title.toLowerCase().includes('track') 
  const apkLink = project.apkLink || "https://github.com/AmosQuety/RentalTrack/releases/download/asset/Rental.new.apk";

  return (
    <motion.div
      layout
      transition={isLowDataMode ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 30 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`${PANEL} ${PANEL_HOVER} p-6 flex flex-col group/card`}
    >
      {/* --- CARD HEADER --- */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-4">
          <div className="border border-line bg-paper p-2.5">
            <IconComponent className="text-ink" size={22} />
          </div>
          <h3 className="font-display text-2xl font-extrabold tracking-[-0.02em] text-ink group">
            {project.liveLink ? (
              <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className={`hover:underline decoration-signal decoration-4 underline-offset-4 ${FOCUS_RING}`}>
                {project.title}
                <span className="inline-block transition-transform group-hover:translate-x-1 ml-2 text-muted">
                  →
                </span>
              </a>
            ) : (
              project.title
            )}
          </h3>
        </div>
      </div>

      {/* --- VISUAL PREVIEW --- */}
      <div className="mb-6 min-h-[180px] overflow-hidden">
        {(canPlayVideo && isVideoRequested) ? (
          <div className={`w-full bg-plate p-2.5 flex items-center justify-center relative overflow-hidden group/visual ${
            isMobileApp ? 'h-[400px]' : 'aspect-video'
          }`}>
            <video
              ref={videoRef}
              src={project.video}
              autoPlay
              controls
              muted
              loop
              playsInline
              onError={() => setVideoError(true)}
              className="h-full w-full object-cover"
              preload="none"
            />
          </div>
        ) : activeLens === 'engineer' ? (
          <ArchitectureXRay 
            {...(project.title.trim().toLowerCase() === "xemora" ? {
              backend: 'FastAPI/Node',
              data: 'Supabase/Vector',
              scores: { speed: 92, security: 98, cost: 85 }
            } : project.title.trim().toLowerCase() === "authhub" ? {
              client: 'Developer Portal',
              backend: 'Node/Express',
              data: 'Postgres/Redis',
              scores: { speed: 89, security: 99, cost: 87 }
            } : project.title.trim().toLowerCase() === "refugelink" ? {
              backend: 'Node/Express',
              data: 'PostgreSQL',
              scores: { speed: 85, security: 80, cost: 95 }
            } : {})}
          />
        ) : (activeLens === 'recruiter' || videoError || isLowDataMode || canPlayVideo) ? (
          <div className={`w-full bg-plate p-2.5 flex items-center justify-center relative overflow-hidden group/visual ${
            isMobileApp ? 'h-[400px]' : 'aspect-video'
          }`}>
            {project.image ? (
              <img 
                src={project.cardImage || project.image} 
                alt={project.title} 
                className="h-full w-auto object-contain" 
              />
            ) : (
              <>
                <div className="p-4 bg-paper border border-line">
                   <IconComponent className="text-muted" size={48} />
                </div>
              </>
            )}
            {canPlayVideo && (
              <button
                type="button"
                onClick={() => setIsVideoRequested(true)}
                className={`absolute bottom-5 left-5 ${PRIMARY_BUTTON}`}
              >
                <FaPlay aria-hidden="true" size={12} /> Watch demo
              </button>
            )}
          </div>
        ) : null}
      </div>

      <div className="mb-4">
        <p className="text-ink/80 text-[15px] leading-relaxed">
          {project.description}
        </p>
      </div>

      {/* --- FOOTER --- */}
      <div className="mt-auto">
        <div className="mb-4 text-muted">
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span key={tech} className={TAG}>
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 text-muted relative">
          
          {/* MOBILE SCAN FEATURE  */}
          {isMobileApp && (
            <div className="relative">
              <button
                onMouseEnter={() => setShowQR(true)}
                onMouseLeave={() => setShowQR(false)}
                onFocus={() => setShowQR(true)}
                onBlur={() => setShowQR(false)}
                className={SMALL_BUTTON}
              >
                <FaMobileAlt /> Scan to Install
              </button>

              <AnimatePresence>
                {showQR && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.9 }}
                    className="absolute bottom-full mb-4 right-0 p-3 bg-white border-2 border-[#111] z-50 flex flex-col items-center"
                  >
                    <Suspense fallback={<div className="h-[140px] w-[140px]" />}>
                      <QRCodeSVG value={apkLink} size={140} level="H" includeMargin={true} />
                    </Suspense>
                    <span className="text-[10px] text-[#111] font-black mt-2 uppercase tracking-tighter">Direct APK Download</span>
                    <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white border-r-2 border-b-2 border-[#111] rotate-45"></div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {project.caseStudy && (
            <Link to={`/work/${project.caseStudy}`} className={`${SMALL_BUTTON} mr-auto`}>
              Read case study <span aria-hidden="true">→</span>
            </Link>
          )}

          {project.title.trim().toLowerCase() === "xemora" && (
            <button
              onClick={() => setShowDemo(true)}
              className={`${SMALL_BUTTON} z-20`}
            >
              <FaUserShield /> Verify Identity (Demo)
            </button>
          )}

          {project.title.trim().toLowerCase() === "pycodecommenter" && (
            <button
              onClick={() => setShowSandbox(true)}
              className={`${SMALL_BUTTON} z-20`}
            >
              <FaCode /> Try Sandbox
            </button>
          )}
          
          {project.githubLink && (
            <a href={project.githubLink} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} source code`} className={`grid h-10 w-10 place-items-center hover:text-ink transition-colors ${FOCUS_RING}`}>
              <FaGithub size={20} />
            </a>
          )}
          {project.liveLink && (
            <a href={project.liveLink} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title}`} className={`grid h-10 w-10 place-items-center hover:text-ink transition-colors ${FOCUS_RING}`}>
              <FaExternalLinkAlt size={18} />
            </a>
          )}
        </div>
      </div>

      <AnimatePresence>
        {showDemo && (
          <Suspense fallback={null}>
            <PrismIdentityLab onClose={() => setShowDemo(false)} />
          </Suspense>
        )}
        {showSandbox && (
          <Suspense fallback={null}>
            <PyCodeCommenterSandbox onClose={() => setShowSandbox(false)} />
          </Suspense>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

ProjectCard.propTypes = {
  project: PropTypes.shape({
    icon: PropTypes.elementType,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    technologies: PropTypes.arrayOf(PropTypes.string).isRequired,
    githubLink: PropTypes.string,
    liveLink: PropTypes.string,
  }).isRequired,
};

export default ProjectCard;