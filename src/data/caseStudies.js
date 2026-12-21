// Case studies: one short page per top project, served at /work/<slug>.
// Facts come from the CV, the project READMEs and the capstone write-up; keep them that way.
import xemoraImg from "../assets/projects/prism_ai.png";
import authHubImg from "../assets/projects/authub.png";
import pyCodeCommenterImg from "../assets/projects/pycodecommenter.png";

export const caseStudies = [
  {
    slug: "rukiga-yoruba-dataset",
    title: "Rukiga and Yoruba Short Text and Proverbs",
    kind: "Dataset · Capstone project",
    summary:
      "A small, carefully reviewed bilingual dataset for two under-represented African languages, built with Jesulewami Kupoluyi for the Tonative Data Academy course on African Language Data Curation.",
    period: "October to December 2026",
    stack: ["Python", "Data curation", "Hugging Face"],
    image: "/certificates/tonative-african-language-data-curation.png",
    imageAlt: "Tonative Data Academy certificate of completion in African Language Data Curation",
    links: [
      {
        label: "Dataset on Hugging Face",
        href: "https://huggingface.co/datasets/rukiga-yoruba-datacuration/rukiga-yoruba-short-text-proverbs",
      },
      {
        label: "Curation pipeline on GitHub",
        href: "https://github.com/AmosQuety/african-lang-data-practicals/tree/practical2-run/practical2",
      },
    ],
    facts: [
      { label: "Entries", value: "78" },
      { label: "Rukiga / Yoruba", value: "63 / 15" },
      { label: "Rukiga reviewed", value: "57 of 63" },
      { label: "Proverbs", value: "16" },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Rukiga, my first language, is spoken in the Kigezi region of south-western Uganda and has no Wikipedia. When we tried to collect openly licensed web text for it, the sources we could reach were either unreachable or held no Rukiga at all.",
          "Yoruba is much larger, but its tone marks and underdotted letters are often stripped or mangled in data pipelines, which changes the meaning of the text.",
        ],
      },
      {
        heading: "What we built",
        body: [
          "78 original entries written by the two of us: 63 in Rukiga and 15 in Yoruba. Every entry has an English translation and 18 metadata fields, covering greetings, a market dialogue, short everyday topics, a self-introduction dialogue and 16 proverbs.",
        ],
        points: [
          "Preprocessing: Unicode NFC normalisation, invisible characters removed, whitespace and quotes cleaned. Diacritics were never removed or “corrected”, and two exact duplicates were removed and logged.",
          "Validation: automatic checks raised 53 flags. 11 came from a faulty check that missed accented Yoruba vowels stored as single characters, so I recomputed the diacritic figures directly.",
          "Privacy: contributors appear only as codes, and no personal data is in the release.",
          "Licence: our own Rukiga–Yoruba Community Data Licence (RYCDL) v0.1, because the proverbs are communal heritage and a Creative Commons licence could not express credit, benefit or withdrawal for the communities.",
        ],
      },
      {
        heading: "My role",
        body: [
          "I wrote and collected the Rukiga entries, built and ran the curation and validation pipeline, co-wrote the capstone paper and the licence, and prepared the poster we presented at the course's virtual seminar on 10 December 2026. Jesulewami wrote and reviewed the Yoruba entries and co-authored the paper and licence.",
        ],
      },
      {
        heading: "The result",
        body: [
          "An independent fluent Rukiga speaker checked 57 of the 63 Rukiga entries, confirmed 55 and corrected 2, both morphological. The dataset is public on Hugging Face, and the capstone earned me Tonative Data Academy's certificate of completion, issued on 13 December 2026.",
        ],
      },
      {
        heading: "Honest limits",
        points: [
          "It is small and imbalanced, so it suits pilot studies and tool tests, not training or benchmarking.",
          "The Yoruba entries are reviewed only by their author, and 6 Rukiga entries were not reviewed.",
          "Rukiga tone and dialect are not recorded, and no model experiments have been run yet.",
        ],
      },
    ],
  },
  {
    slug: "xemora",
    title: "Xemora",
    kind: "Biometric AI platform",
    summary:
      "A SaaS platform that combines face recognition, liveness checks and document question-answering, split across a Node.js gateway and a Python AI service.",
    period: "Freelance work",
    stack: ["React", "TypeScript", "Node.js", "GraphQL", "Python", "FastAPI", "PostgreSQL", "pgvector", "Gemini", "Docker"],
    image: xemoraImg,
    imageAlt: "Xemora screenshot",
    links: [
      { label: "Live demo", href: "https://prism-vision.vercel.app" },
      { label: "Source code", href: "https://github.com/AmosQuety/Super-AI-App" },
    ],
    facts: [
      { label: "Face embedding", value: "512-d" },
      { label: "Services", value: "3" },
      { label: "Hosting", value: "Vercel · Render · HF Spaces" },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Bring computer vision, biometric security and generative AI into one product that a single developer can run on free-tier hosting, without the AI parts slowing down or falling over the rest of the app.",
        ],
      },
      {
        heading: "What I built",
        points: [
          "Passwordless Face ID sign-in using 512-dimensional FaceNet512 embeddings, with real-time liveness and anti-spoofing checks based on micro-expression analysis.",
          "A document Q&A module using Gemini embeddings and pgvector, which routes each question to the user's documents or to general knowledge.",
          "A voice command layer with a live visualisation of the audio.",
          "Three separately deployed parts: a React frontend on Vercel, a Node.js GraphQL gateway on Render and a Dockerised Python AI engine on Hugging Face Spaces.",
          "A round-robin API key rotator that multiplies free-tier throughput without degrading the service.",
        ],
      },
      { heading: "My role", body: ["I built and deployed the platform: the frontend, the GraphQL gateway and the Python AI engine."] },
      {
        heading: "The result",
        body: [
          "Xemora is live at prism-vision.vercel.app, and the identity check can be tried from the project card on this site.",
        ],
      },
    ],
  },
  {
    slug: "authhub",
    title: "AuthHub",
    kind: "Identity provider",
    summary:
      "Sign-in infrastructure for developers: a multi-tenant OAuth 2.0 and OpenID Connect provider with MFA, passkeys and a self-service developer portal.",
    period: "Freelance work",
    stack: ["Node.js", "TypeScript", "Express 5", "PostgreSQL", "Redis", "React", "Stripe"],
    image: authHubImg,
    imageAlt: "AuthHub screenshot",
    links: [
      { label: "Live demo", href: "https://auth-hubb.vercel.app" },
      { label: "Source code", href: "https://github.com/AmosQuety/AuthHub" },
    ],
    facts: [
      { label: "Standards", value: "OAuth 2.0 · OIDC" },
      { label: "Sign-in", value: "PKCE · TOTP · Passkeys" },
      { label: "Tokens", value: "RS256 JWT" },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Most apps need secure sign-in, but standards-compliant OAuth 2.0 and OpenID Connect are hard to get right. AuthHub gives developers a provider they can register their apps with and run themselves.",
        ],
      },
      {
        heading: "What I built",
        points: [
          "Full OIDC and OAuth 2.0 flows, including Authorization Code with PKCE and client credentials.",
          "Multi-factor sign-in with TOTP, and passkeys over WebAuthn.",
          "RS256-signed JWTs with dynamic key rotation.",
          "Multi-tenancy, with Stripe subscription billing whose plan entitlements are written into token scopes for downstream checks.",
          "A self-service developer portal where tenants register OAuth 2.0 clients and rotate secrets without an administrator.",
        ],
      },
      { heading: "My role", body: ["I engineered the identity provider, the Stripe billing integration and the developer portal."] },
      { heading: "The result", body: ["AuthHub is live at auth-hubb.vercel.app, with its source on GitHub."] },
    ],
  },
  {
    slug: "pycodecommenter",
    title: "PyCodeCommenter",
    kind: "Open-source Python package",
    summary:
      "A command-line tool that writes, checks and measures Google-style docstrings for Python by reading its syntax tree, with no AI calls.",
    period: "Open source",
    stack: ["Python", "AST", "PyPI", "GitHub Actions", "Pre-commit"],
    image: pyCodeCommenterImg,
    imageAlt: "PyCodeCommenter screenshot",
    links: [
      { label: "View on PyPI", href: "https://pypi.org/project/pycodecommenter/" },
      { label: "Source code", href: "https://github.com/AmosQuety/PyCodeCommenter" },
      {
        label: "Read the article",
        href: "https://dev.to/amosquety/why-your-python-docstrings-lie-and-how-to-fix-it-1f31",
      },
    ],
    facts: [
      { label: "Install", value: "pip install pycodecommenter" },
      { label: "Latest feature", value: "v2.1.0 --dry-run" },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Docstrings drift out of date as code changes, and AI-generated docstrings often guess. Teams end up with documentation that quietly lies about parameters, return types and exceptions.",
        ],
      },
      {
        heading: "What I built",
        points: [
          "Docstring generation from the code's syntax tree, so the output is deterministic and works offline.",
          "Validation of parameters, return types, exceptions and documentation quality, plus a coverage measure.",
          "Hooks for CI pipelines and pre-commit, so the checks run on every change.",
          "--dry-run and --backup options, added in v2.1.0, so changes can be previewed and undone.",
        ],
      },
      { heading: "My role", body: ["I wrote, packaged and maintain it, and wrote the Dev.to article that explains it."] },
      {
        heading: "The result",
        body: [
          "It is published on PyPI, can be tried in the sandbox on this site, and its pyOpenSci pre-submission inquiry was accepted as in scope in September 2026.",
        ],
      },
    ],
  },
];

export const findCaseStudy = (slug) => caseStudies.find((study) => study.slug === slug);
