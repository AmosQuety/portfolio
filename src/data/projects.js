// Single source of project facts for the hero slideshow and the projects grid.
import { FaLanguage, FaMobileAlt, FaWhatsapp, FaBrain, FaCapsules, FaTv, FaUserShield, FaJava, FaDiceFive } from "react-icons/fa";
import { SiPypi } from "react-icons/si";
import { BsBuilding } from "react-icons/bs";

// Project mockups
import xemoraImg from "../assets/projects/prism_ai.png";
import xemoraVideo from "../assets/projects/Xemora.mp4";
import refugeLinkImg from "../assets/projects/refugelink.png";
import rentalTrackImg from "../assets/projects/rentaltrack.png";
import lugaLingoImg from "../assets/projects/lugalingo.png";
import hostelEaseImg from "../assets/projects/hostelease.png";
import pyCodeCommenterImg from "../assets/projects/pycodecommenter.png";
import pharmaSearchImg from "../assets/projects/pharmasearch.png";
import serieDownloaderImg from "../assets/projects/seriedownloader.png";
import authHubImg from "../assets/projects/authub.png";
// Card versions: the same screenshots in a light browser frame, so the dark app screens sit well on the light theme.
import xemoraCardImg from "../assets/projects/xemora_card.png";
import authHubCardImg from "../assets/projects/authhub_card.png";
import javaCodeCommenterImg from "../assets/projects/javacodecommenter.png";
import playgroundImg from "../assets/projects/theplayground.png";

export const projects = [
  {
    title: "Xemora",
    icon: FaBrain,
    image: xemoraImg,
    cardImage: xemoraCardImg,
    video: xemoraVideo,
    description:
      "Production-grade biometric SaaS combining Computer Vision & GenAI. Features Face ID login, liveness detection, and RAG document analysis using a microservices architecture (Node.js + Python).",
    technologies: ["React", "GraphQL", "Python", "FastAPI", "Gemini API", "DeepFace", "Supabase"],
    githubLink: "https://github.com/AmosQuety/Super-AI-App",
    liveLink: "http://prism-vision.vercel.app",
    caseStudy: "xemora",
    // Present on the three projects featured in the hero slideshow, in slide order.
    hero: {
      order: 1,
      kind: "Biometric AI platform",
      line: "Face ID sign-in, liveness checks and document Q&A, split across a Node.js gateway and a Python AI service.",
      detail: "React · GraphQL · FastAPI · pgvector · Gemini",
      primaryLabel: "Live demo",
      host: "prism-vision.vercel.app",
    },
  },
  {
    title: "AuthHub",
    icon: FaUserShield,
    image: authHubImg,
    cardImage: authHubCardImg,
    description:
      "Developer-first identity platform for OAuth 2.0 and OpenID Connect with multi-tenant support, JWT sessions, MFA, and a self-service developer portal for secure authentication infrastructure.",
    technologies: ["TypeScript", "React", "Vite", "Tailwind CSS", "Node.js", "PostgreSQL", "Redis"],
    githubLink: "https://github.com/AmosQuety/AuthHub",
    liveLink: "https://auth-hubb.vercel.app",
    caseStudy: "authhub",
    hero: {
      order: 2,
      kind: "Identity provider",
      line: "Sign-in infrastructure for developers: OAuth 2.0 and OpenID Connect with PKCE, MFA, passkeys and many tenants.",
      detail: "Node.js · Express 5 · PostgreSQL · Redis · React",
      primaryLabel: "Live demo",
      host: "auth-hubb.vercel.app",
    },
  },
  {
    title: "The Playground",
    icon: FaDiceFive,
    image: playgroundImg,
    description:
      "Live party games for reunions, cell groups and game nights: 19 games, from Trivia to Sketch Guess, played from each person's own phone. The ASP.NET Core server decides every result, so nobody can cheat from their browser.",
    technologies: [".NET 10", "C#", "ASP.NET Core", "SignalR", "PostgreSQL", "React", "TypeScript"],
    githubLink: "https://github.com/AmosQuety/Random-Room",
    liveLink: "https://random-room.onrender.com/",
  },
  {
    title: "PharmaSearch",
    icon: FaCapsules,
    image: pharmaSearchImg,
    description:
      "A B2B pharmaceutical platform connecting pharmacists and wholesalers across Uganda. Features real-time medicine availability search with fuzzy matching, wholesaler verification, and an inventory management dashboard.",
    technologies: ["React", "Node.js", "Express", "Supabase", "PostgreSQL", "Tailwind CSS"],
    githubLink: "https://github.com/AmosQuety/Drug-Site",
    liveLink: "https://drug-site-three.vercel.app",
  },

  {
    title: "PyCodeCommenter",
    icon: SiPypi,
    image: pyCodeCommenterImg,
    description:
      "Automated Google-style docstring generator for Python using AST parsing, saving developers significant documentation time.",
    technologies: ["Python", "AST", "PyPI"],
    githubLink: "https://github.com/AmosQuety/PyCodeCommenter",
    liveLink: "https://pypi.org/project/pycodecommenter/",
    caseStudy: "pycodecommenter",
    hero: {
      order: 3,
      kind: "Open-source Python package",
      line: "Writes Google-style docstrings for Python by reading its syntax tree. No AI calls, works offline.",
      detail: "pip install pycodecommenter",
      primaryLabel: "View on PyPI",
      host: "pypi.org/project/pycodecommenter",
    },
  },

  {
    title: "JavaCodeCommenter",
    icon: FaJava,
    image: javaCodeCommenterImg,
    description:
      "The Java counterpart of PyCodeCommenter: a command-line tool that generates Javadoc from real method signatures, validates existing Javadoc and reports coverage, with JSON and Markdown output and exit codes for CI.",
    technologies: ["Java 17", "JavaParser", "picocli", "Maven", "JUnit 5"],
    githubLink: "https://github.com/AmosQuety/JavaCodeCommenter",
    liveLink: null,
  },
  {
    title: "RentalTrack",
    icon: FaMobileAlt,
    image: rentalTrackImg,
    description:
      "Offline React Native property management app for landlords to track tenants, rent payments, and automate reminders. Features SQLite database, local notifications, and comprehensive analytics.",
    technologies: ["React Native", "TypeScript", "SQLite", "Expo", "Node.js"],
    githubLink: "https://github.com/AmosQuety/RentalTrack",
    liveLink: "https://drive.google.com/file/d/110kPGSJT9Gp4vVRQyHor5Qlf8PKCAlZK/view?usp=sharing",
  },

  {
    title: "Serie Downloader",
    icon: FaTv,
    image: serieDownloaderImg,
    description:
      "A high-performance desktop media center and automated downloader built with the Electron-Vite ecosystem. Transforms local libraries into a streaming-like experience with rich metadata enrichment and automated installers.",
    technologies: ["Electron", "React", "TypeScript", "Vite", "SQLite", "Zustand", "Playwright"],
    githubLink: "https://github.com/AmosQuety/Serie-Downloader",
    liveLink: "https://github.com/AmosQuety/Serie-Downloader/releases", // Directing to releases for the desktop app
  },
  {
    title: "RefugeLink",
    icon: FaWhatsapp,
    image: refugeLinkImg,
    description:
      "AI-powered WhatsApp chatbot providing 24/7 refugee assistance in Mbarara, Uganda. Delivers instant access to registration info, food assistance, shelter, and emergency contacts via conversational interface.",
    technologies: ["TypeScript", "Node.js", "Express", "Twilio API", "Supabase", "PostgreSQL", "Render"],
    githubLink: "https://github.com/AmosQuety/RefugeLink",
    liveLink: "https://wa.me/14155238886?text=join%20mail-iron",
  },

  {
    title: "LugaLingo",
    icon: FaLanguage,
    image: lugaLingoImg,
    description:
      "A gamified language-learning application focused on teaching Luganda through structured lessons, progress tracking, and achievement-based motivation.",
    technologies: ["React", "Node.js", "Firebase"],
    githubLink: null,
    liveLink: null,
    // not fully finished yet
  },
  {
    title: "HostelEase",
    icon: BsBuilding,
    image: hostelEaseImg,
    description:
      "A web-based hostel booking and management system that allows students to browse, reserve, and confirm hostel accommodation remotely, while enabling administrators to manage availability, allocations, and records digitally",
    technologies: ["React", "Node.js", "MongoDB"],
    githubLink: "https://github.com/AmosQuety/HostelEase",
    liveLink: null,
  },
];

export const featuredProjects = projects.filter((project) => project.hero).sort((a, b) => a.hero.order - b.hero.order);
