export type ProjectFilter =
  | "Full Stack"
  | "AI / ML"
  | "Cybersecurity"
  | "Real-Time Systems"
  | "Graphics";

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface Note {
  title: string;
  body: string;
}

export type ProjectStatus = "Completed" | "In progress" | "Maintained" | "Archived";

export interface Project {
  slug: string;
  number: string;
  title: string;
  category: string;
  filters: ProjectFilter[];
  year: string;
  status: ProjectStatus;
  shortDescription: string;
  thesis: string;
  technologies: string[];
  featured: boolean;
  priority: 1 | 2 | 3;
  subtitle: string;
  /** Short mono labels for the typographic visual when no real media exists. */
  specs: string[];
  overview?: string;
  problem?: string;
  features?: Note[];
  /** Components and how they relate. */
  architecture?: { name: string; role: string }[];
  highlights?: string[];
  techGroups?: { label: string; items: string[] }[];
  challenges?: Note[];
  outcomes?: string[];
  /** Honest scope limits shown on the detail page. */
  notes?: string;
  links?: {
    github?: string;
    live?: string;
  };
  media?: {
    hero?: ProjectImage;
    screenshots?: ProjectImage[];
    diagram?: ProjectImage;
  };
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
  type: "Work" | "Education" | "Internship" | "Milestone";
  /** Human-readable span shown on the timeline (verified in docs/portfolio-context.md). */
  range?: string;
}

export interface SkillCategory {
  name: string;
  skills: { name: string; level?: string }[];
}

export const portfolioData = {
  name: "Aniket De",
  firstName: "Aniket",
  lastName: "De",
  roles: [
    "Software Engineer",
    "Full-Stack Developer",
    "AI/Product Engineering",
  ],
  location: "Mangalore, India",
  status: "Incoming Analyst at Deloitte India",
  headline: "SOFTWARE ENGINEER / AI",
  seoDescription:
    "Aniket De is a software engineer in Mangalore, India, building full-stack, AI and real-time systems.",
  about:
    "I build software where product interfaces, backend systems and AI capabilities have to work as one system.",
  email: "aniketde66@gmail.com",
  socials: {
    github: "https://github.com/aniprogramer",
    linkedin: "https://www.linkedin.com/in/aniket-de-2a6166293/",
    instagram: "https://www.instagram.com/aniketde66/",
    resume: "/resume.pdf",
  },
  /** Verified facts from docs/portfolio-context.md. Shown as plain statements, not dashboard metrics. */
  facts: [
    { label: "Experience", value: "Software Engineering Intern, Datavex AI (Mar to Nov 2026)" },
    { label: "Study", value: "B.E. Computer Science, Sahyadri College of Engineering and Management" },
    { label: "CGPA", value: "9.28" },
    { label: "Hackathons", value: "Top 3 across 4 events, selected for SIH 2025" },
  ],
  skills: [
    {
      name: "LANGUAGES",
      skills: [
        { name: "Java" },
        { name: "Python" },
        { name: "JavaScript" },
        { name: "TypeScript" },
        { name: "SQL" },
        { name: "C" },
      ],
    },
    {
      name: "FRONTEND / WEB",
      skills: [
        { name: "React.js" },
        { name: "Next.js" },
        { name: "HTML" },
        { name: "CSS" },
        { name: "Tailwind CSS" },
        { name: "EJS" },
      ],
    },
    {
      name: "BACKEND",
      skills: [
        { name: "Node.js" },
        { name: "Express.js" },
        { name: "FastAPI" },
      ],
    },
    {
      name: "DATABASES / ORM",
      skills: [
        { name: "PostgreSQL" },
        { name: "MySQL" },
        { name: "MongoDB" },
        { name: "Prisma ORM" },
      ],
    },
    {
      name: "DEVOPS / TOOLS",
      skills: [
        { name: "Docker" },
        { name: "Git" },
        { name: "GitHub" },
        { name: "GitLab" },
        { name: "Maven" },
        { name: "Linux" },
      ],
    },
    {
      name: "AI / SYSTEMS",
      skills: [
        { name: "Google Gemini API" },
        { name: "Ollama" },
        { name: "WASM" },
        { name: "React Three Fiber" },
        { name: "Tree-sitter" },
        { name: "REST APIs" },
      ],
    },
  ] as SkillCategory[],
  projects: [
    {
      slug: "wanderlust",
      year: "2026",
      status: "Completed",
      number: "01",
      title: "Wanderlust",
      subtitle: "Accommodation marketplace with request-to-book stays, maps and separate guest and host modes",
      category: "TRAVEL PLATFORM",
      filters: ["Full Stack"],
      shortDescription: "Full-stack accommodation marketplace with host-approved bookings.",
      thesis:
        "Developed a full-stack accommodation marketplace on MVC architecture with host-approved bookings, search, maps, reviews and defence-in-depth security.",
      overview:
        "Wanderlust is an Airbnb-inspired marketplace. Visitors search and browse stays; guests request dates and hosts accept or decline them; hosts publish listings with photos and manage availability. One account switches between guest and host modes. It is a server-rendered application, so every rule about who may do what, which input is valid and which nights are free is enforced on the server.",
      technologies: [
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "EJS",
        "Passport.js",
        "Cloudinary",
        "Mapbox",
        "Joi",
        "Jest",
        "Playwright",
      ],
      techGroups: [
        { label: "Backend", items: ["Node.js", "Express.js", "Multer", "Nodemailer"] },
        { label: "Frontend", items: ["EJS", "ejs-mate layouts", "Vanilla JavaScript", "CSS tokens", "Bootstrap grid"] },
        { label: "Database", items: ["MongoDB", "Mongoose", "connect-mongo sessions"] },
        { label: "Auth & security", items: ["Passport.js (local)", "Helmet", "csrf-sync", "Rate limiting", "Joi"] },
        { label: "Services", items: ["Cloudinary", "Mapbox", "Render"] },
        { label: "Testing & delivery", items: ["Jest", "Supertest", "Playwright", "GitHub Actions", "Docker"] },
      ],
      featured: true,
      priority: 1,
      specs: ["MVC", "BOOKINGS", "MAPS", "TESTED"],
      problem:
        "A marketplace has to let anyone browse while keeping each person's data and actions under their control. Two guests must not end up confirmed for the same night, a host's exact address must stay private until a stay is confirmed, and reviews should come from people who actually stayed.",
      features: [
        { title: "Request-to-book stays", body: "Guests pick dates and send a request that the host accepts or declines; unanswered requests expire after 48 hours. The quoted price and cancellation policy are stored on the booking, so later listing edits do not change them." },
        { title: "Guest and host modes", body: "One account does both. Guests get saved stays and trips; hosts get their listings, reservations and blocked dates." },
        { title: "Search, filters and maps", body: "Text search with filters for category, price, guests, amenities and available dates. Mapbox provides address lookup and maps, and the public sees only an approximate location." },
        { title: "Listings and photos", body: "Hosts publish listings or keep drafts, with up to six photos stored in Cloudinary and a choice of eight currencies." },
        { title: "Verified-stay reviews", body: "Only a guest whose confirmed stay has ended can review a listing, once." },
        { title: "Accounts", body: "Passport local login with sessions in MongoDB, email verification, password reset, data export and account deletion." },
        { title: "Moderation and reporting", body: "Users can report listings, and an admin page can hide listings and resolve reports and support messages." },
      ],
      architecture: [
        { name: "Browser and EJS views", role: "Server-rendered pages from a shared layout, enhanced by small self-hosted scripts for the calendar, maps and menus." },
        { name: "Express middleware and routers", role: "Security headers, sessions, CSRF and rate limits, then per-route login, mode, ownership and validation checks." },
        { name: "Controllers and utilities", role: "Booking, availability, pricing, search and email logic." },
        { name: "Mongoose models", role: "Listings, bookings, reviews, users, reports and support messages, with versioned migrations." },
        { name: "External services", role: "MongoDB for data and sessions, Cloudinary for photos, Mapbox for maps, SMTP for email." },
      ],
      highlights: [
        "Double booking is blocked in the database: a booking stores one entry per night under a unique partial index.",
        "A strict Content Security Policy with self-hosted libraries, CSRF tokens on writes and rate limits on sensitive routes.",
        "No background worker: request expiry is judged at query time and written down by an idempotent sweep.",
      ],
      challenges: [
        { title: "Concurrent confirmations", body: "An availability check alone can race, so the unique index on nights is the final guard against two confirmed stays." },
        { title: "Location privacy", body: "The exact pin and street address stay private; a separate nearby point is stored for public maps and radius search." },
        { title: "Evolving live data", body: "Numbered migrations upgrade existing documents as the schema grows." },
      ],
      outcomes: [
        "Deployed on Render with a health check endpoint.",
        "Unit, integration and browser test suites (Jest, Supertest, Playwright) with a GitHub Actions workflow.",
      ],
      notes:
        "Portfolio project: no online payments. Guests pay at the property and nothing is charged on the site.",
      links: {
        github: "https://github.com/aniprogramer/wanderlust",
        live: "https://ani-wanderlust.onrender.com/",
      },
      media: {
        hero: { src: "/images/projects/wanderlust/explore.webp", alt: "Wanderlust home page with destination search and category tiles", width: 1600, height: 1089 },
        screenshots: [
          { src: "/images/projects/wanderlust/grid.webp", alt: "Grid of stay listings with photos and nightly prices", width: 1600, height: 1089, caption: "Browse stays" },
          { src: "/images/projects/wanderlust/listing.webp", alt: "Listing page for a beach house with house rules and cancellation terms", width: 1600, height: 1089, caption: "Listing details" },
          { src: "/images/projects/wanderlust/listing-booking.webp", alt: "Booking panel with availability calendar and request terms", width: 1600, height: 1089, caption: "Request to book" },
          { src: "/images/projects/wanderlust/signup.webp", alt: "Sign up form with password rules and guest or host choice", width: 1600, height: 1089, caption: "Account creation" },
        ],
      },
    },
    {
      slug: "sentinel-agents",
      year: "2026",
      status: "Completed",
      number: "02",
      title: "Sentinel Agents",
      subtitle: "Multi-agent vulnerability analysis with AST parsing and sandboxed exploit runs",
      category: "AI SECURITY TOOLING",
      filters: ["AI / ML", "Cybersecurity"],
      shortDescription: "Hackathon prototype that audits a repository with LLM agents, tries exploits in Docker and proposes patches.",
      thesis:
        "AI-assisted security prototype that scans a repository, uses AST context and LLM agents to find vulnerabilities, runs generated exploits in a Docker sandbox and proposes patches.",
      overview:
        "Sentinel Agents is a hackathon team project. Given a repository URL, a FastAPI backend clones it and scans its files. Tree-sitter extracts structure, inputs and dangerous calls from Python code, an auditor agent rates the findings, and for exploitable ones further agents write a proof-of-exploitation script and a patch. A Next.js dashboard streams the run as a live log.",
      technologies: ["Python", "FastAPI", "Tree-sitter", "Docker", "Llama 3.3 on Groq", "Next.js", "TypeScript", "Tailwind CSS"],
      techGroups: [
        { label: "Backend", items: ["Python", "FastAPI", "Pydantic"] },
        { label: "Analysis", items: ["Tree-sitter AST parsing", "Llama 3.3 70B via Groq"] },
        { label: "Frontend", items: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"] },
        { label: "Infrastructure", items: ["Docker sandboxing"] },
      ],
      featured: false,
      priority: 1,
      specs: ["TREE-SITTER AST", "DOCKER SANDBOX", "MULTI-AGENT PIPELINE"],
      features: [
        { title: "Repository scan", body: "Clones a repository and audits its Python, JavaScript, JSON and environment files." },
        { title: "AST context for Python", body: "Extractors collect functions, classes, imports, globals, user-input sources and dangerous calls to give the auditor more than raw text." },
        { title: "Agent pipeline", body: "Auditor, red team, blue team and verifier steps, each returning JSON checked against a schema on the API." },
        { title: "Sandboxed exploit runs", body: "Generated scripts run in a Docker container with networking disabled, a 128 MB memory limit, a 15-second timeout and read-only mounts." },
        { title: "Patch loop", body: "Up to three patch attempts are re-tested, and the original file is restored afterwards." },
        { title: "Live dashboard", body: "A Next.js page streams the backend log and shows which agent is active, with repository commit details." },
      ],
      architecture: [
        { name: "Next.js dashboard", role: "Takes the repository URL and renders the streamed log." },
        { name: "FastAPI service", role: "Clones the target and exposes the agent endpoints." },
        { name: "Orchestrator", role: "Walks files, runs the pipeline and handles retries." },
        { name: "AST engine", role: "Tree-sitter extractors for Python source." },
        { name: "Docker sandbox", role: "Runs generated exploit scripts in isolation." },
      ],
      notes:
        "Hackathon prototype, not production-ready: findings and patches come from a language model and are not validated, AST analysis covers Python only, and the sandbox verification step is not yet connected to the cloned repository. No live demo.",
      links: {
        github: "https://github.com/aniprogramer/sentinel-agents",
      },
      media: {
        hero: { src: "/images/projects/sentinel-agents/dashboard.webp", alt: "Sentinel Agents dashboard with repository input, agent status cards and execution log", width: 1600, height: 1089 },
      },
    },
    {
      slug: "zerodha-clone",
      year: "2026",
      status: "Completed",
      number: "03",
      title: "Zerodha Clone",
      subtitle: "Marketing site, trading-style dashboard and REST API with login, built for learning",
      category: "FINTECH UI / EDUCATIONAL",
      filters: ["Full Stack"],
      shortDescription:
        "Educational trading-style web app: a React marketing site, a portfolio dashboard and an API with login.",
      thesis:
        "Developed an educational Zerodha-inspired application with a multi-page React site, a separate trading-style dashboard, and a Node.js/Express API backed by MongoDB. Independent project, not affiliated with Zerodha.",
      overview:
        "This is a learning project that recreates the look and structure of a retail brokerage product: a multi-page public website, a separate dashboard with watchlist, holdings, positions, orders and funds views, and an Express API with MongoDB behind them. Placing an order in the dashboard updates stored holdings, which makes it a working model of portfolio bookkeeping, but nothing connects to a broker, exchange or real money.",
      technologies: ["React", "Node.js", "Express.js", "MongoDB", "Mongoose", "Material UI", "Chart.js", "JWT", "Passport.js"],
      techGroups: [
        { label: "Public site", items: ["React", "React Router", "CSS"] },
        { label: "Dashboard", items: ["React", "Material UI", "Chart.js / react-chartjs-2", "Axios"] },
        { label: "Backend", items: ["Node.js", "Express.js", "cookie-parser"] },
        { label: "Database & auth", items: ["MongoDB", "Mongoose", "Passport (local)", "JWT cookie"] },
      ],
      featured: false,
      priority: 1,
      specs: ["REACT DASHBOARD", "REST API", "JWT + PASSPORT", "DEMO DATA"],
      problem:
        "Recreating a financial product's interface is a practical way to practise splitting a full-stack app into a public site, a data-heavy dashboard and an API, and to model portfolio rules such as average cost and position sizing.",
      features: [
        { title: "Multi-page public site", body: "Home, About, Products, Pricing, Support, Signup and Login pages built as a React single-page app." },
        { title: "Trading-style dashboard", body: "A separate React app with watchlist, holdings, positions, orders, funds and summary views." },
        { title: "Portfolio charts", body: "Chart.js doughnut and bar visualisations of holdings and positions." },
        { title: "Order entry that updates holdings", body: "POST /newOrder saves the order. A BUY merges into an existing holding using a weighted average price; a SELL is rejected if quantity is insufficient and removes the holding when it reaches zero." },
        { title: "Account authentication", body: "Signup and login use Passport's local strategy and issue a JWT in a cookie that expires after one day, with auth-status and logout endpoints." },
        { title: "Persistence", body: "Mongoose models for users, holdings, orders and positions, served through REST endpoints for holdings, positions and orders." },
      ],
      architecture: [
        { name: "Public site (React)", role: "Marketing and account pages. Handles signup and login against the API." },
        { name: "Dashboard (React)", role: "Separate app that fetches holdings, positions and orders from the API with Axios and renders them with Material UI and Chart.js." },
        { name: "API (Express)", role: "Auth endpoints plus holdings, positions and order routes. CORS is limited to the local frontends." },
        { name: "MongoDB (Mongoose)", role: "User, Holding, Position and Order collections." },
      ],
      highlights: [
        "Weighted-average cost: a BUY into an existing holding recomputes the average price from old and new quantity and cost.",
        "SELL guards: orders exceeding the held quantity are refused, and an emptied holding is deleted.",
        "Three separate packages (site, dashboard, backend) that build and run independently.",
      ],
      challenges: [
        { title: "Keeping orders and holdings consistent", body: "Each order writes the order record and then adjusts the holding, so the buy and sell branches carry the bookkeeping rules." },
        { title: "Splitting the frontend", body: "Public pages and dashboard are separate apps, so authentication state has to cross between them through the API and cookie." },
      ],
      outcomes: [
        "Complete order-to-holding flow against a real database.",
        "Authentication falls back to a hard-coded JWT secret when none is configured, so it is not production-hardened.",
      ],
      notes:
        "Educational clone. No brokerage connection, live prices or real trades; the watchlist and sample holdings come from local data files. Not affiliated with Zerodha. The holdings, positions and order endpoints do not check the login token, and portfolio data is shared by all users. No live demo.",
      links: {
        github: "https://github.com/aniprogramer/zerodha-clone-mern",
      },
      media: {
        hero: { src: "/images/projects/zerodha-clone/holdings.webp", alt: "Dashboard holdings table with watchlist, profit and loss and a doughnut chart", width: 1600, height: 1089 },
        screenshots: [
          { src: "/images/projects/zerodha-clone/order-window.webp", alt: "Buy order window with quantity and price fields", width: 1600, height: 1089, caption: "Order entry" },
          { src: "/images/projects/zerodha-clone/holdings-chart.webp", alt: "Holdings totals and bar chart of stock prices", width: 1600, height: 1089, caption: "Portfolio charts" },
          { src: "/images/projects/zerodha-clone/orders.webp", alt: "Orders view listing buy and sell orders", width: 1600, height: 1089, caption: "Order history" },
          { src: "/images/projects/zerodha-clone/home.webp", alt: "Home page of the educational Zerodha clone", width: 1600, height: 1089, caption: "Public site" },
        ],
      },
    },
    {
      slug: "antarsetu",
      year: "2026",
      status: "In progress",
      number: "04",
      title: "Sangam Connect",
      subtitle: "Video meetings on a LiveKit SFU with server-enforced roles and host controls",
      category: "REAL-TIME SYSTEMS / WEBRTC",
      filters: ["Real-Time Systems", "Full Stack"],
      shortDescription:
        "Video-conferencing app for small teams and large rooms, with roles, moderation, chat and meeting history.",
      thesis:
        "A video conferencing platform focused on real-time communication, built on a LiveKit SFU. Previously presented as AntarSetu.",
      overview:
        "Sangam Connect is a video-conferencing app. A LiveKit SFU forwards audio, video and screen share, a Node.js API issues LiveKit tokens and handles accounts, room state and moderation, and Socket.IO carries chat, reactions, raised hands, captions and the waiting room. Each room has server-assigned host, co-host, speaker and attendee roles.",
      technologies: ["React", "Vite", "Node.js", "Express.js", "LiveKit", "WebRTC", "Socket.IO", "MongoDB", "Redis", "WebGL"],
      techGroups: [
        { label: "Frontend", items: ["React 19", "Vite", "React Router", "LiveKit client", "CSS Modules", "WebGL / GLSL"] },
        { label: "Real-time", items: ["LiveKit SFU", "WebRTC", "Socket.IO", "Redis adapter (optional)"] },
        { label: "Backend", items: ["Node.js", "Express.js", "zod", "Helmet", "pino", "Nodemailer"] },
        { label: "Database & auth", items: ["MongoDB", "Mongoose", "bcrypt", "JWT access and refresh tokens"] },
        { label: "Structure & testing", items: ["npm workspaces monorepo", "Node test runner", "Vitest", "React Testing Library"] },
      ],
      featured: false,
      priority: 2,
      specs: ["LIVEKIT SFU", "ROLE-BASED ROOMS", "SOCKET.IO"],
      problem:
        "In a peer-to-peer mesh every participant adds a connection for everyone else, so calls stop scaling quickly. Larger rooms need a media server, a clear idea of who may publish, and moderation the client cannot bypass.",
      features: [
        { title: "Verified accounts and token auth", body: "Email sign-up with a six-digit code, short-lived JWT access tokens, rotating refresh tokens with reuse detection, and rate limits on the auth endpoints." },
        { title: "Roles for large rooms", body: "Past a configurable size, new joiners are listen-only attendees. They raise a hand and a host can let them speak without rejoining." },
        { title: "Host controls", body: "Mute, remove, lock, waiting room, host transfer and co-host promotion, each checked on the server against the caller's LiveKit token." },
        { title: "Adaptive media", body: "Adaptive streaming, dynacast and simulcast layers, with a badge for connection quality and reconnecting." },
        { title: "In-call tools", body: "Chat with history replay, attachments, reactions, browser-based live captions, gallery and speaker views, picture-in-picture, device settings and keyboard shortcuts." },
        { title: "Rooms and history", body: "Join by code or a personal /@username link. Empty rooms expire after a grace period, and past meetings are listed." },
        { title: "Themes and WebGL scene", body: "Light and dark themes synced across tabs, plus a custom GPU-raymarched sculpture on the landing page." },
      ],
      architecture: [
        { name: "Web client", role: "React app for landing, auth, dashboard, history, lobby and meeting room." },
        { name: "LiveKit SFU", role: "Forwards media between participants and reports room events to the API through webhooks." },
        { name: "Express API", role: "Accounts, LiveKit token issuing, room state and moderation." },
        { name: "Socket.IO", role: "Chat, presence, reactions, captions and the waiting room, with a Redis adapter when configured." },
        { name: "MongoDB", role: "Users, refresh tokens, rooms, messages and meeting history." },
      ],
      highlights: [
        "Roles are resolved only on the server; client-supplied identity and admin flags are ignored.",
        "Web and mobile share LiveKit room settings through a workspace package.",
        "API and web test suites cover auth, tokens, webhooks, roles and meeting UI behaviour.",
      ],
      challenges: [
        { title: "Moving from mesh to SFU", body: "Media was moved from direct peer connections to LiveKit, which lets each client upload once instead of once per peer." },
        { title: "Live permission changes", body: "Promoting an attendee updates their permissions through the LiveKit server API, so they can publish without reconnecting." },
      ],
      notes:
        "Still in progress: recording and breakout rooms keep server state only, the Socket.IO handshake is not yet token-verified, the mobile app is an untested scaffold and large-room load has not been tested. No live demo.",
      links: {
        github: "https://github.com/aniprogramer/sangam-connect",
      },
      media: {
        hero: { src: "/images/projects/sangam-connect/landing-dark.webp", alt: "Sangam Connect landing page with a 3D ribbon and a meeting preview illustration", width: 1600, height: 1089 },
        screenshots: [
          { src: "/images/projects/sangam-connect/home.webp", alt: "Dashboard with instant meeting and join by code", width: 1600, height: 1089, caption: "Dashboard" },
          { src: "/images/projects/sangam-connect/lobby.webp", alt: "Pre-join lobby with camera, microphone and device settings", width: 1600, height: 1089, caption: "Pre-join lobby" },
          { src: "/images/projects/sangam-connect/landing-light.webp", alt: "Landing page in the light theme", width: 1600, height: 1089, caption: "Light theme" },
        ],
      },
    },
    {
      slug: "dga-sentry",
      year: "2026",
      status: "Completed",
      number: "05",
      title: "DGA Sentry",
      subtitle: "Explainable ML console for spotting algorithmically generated domains",
      category: "AI/ML / CYBERSECURITY",
      filters: ["AI / ML", "Cybersecurity"],
      shortDescription:
        "Explainable ML console that flags algorithmically generated domains, audits bulk DNS logs and monitors model drift.",
      thesis:
        "Built a full-stack tool for spotting domains produced by Domain Generation Algorithms. Lexical features feed a two-stage classifier, TreeSHAP explains each verdict, and a React console supports single lookups, bulk audits and drift monitoring.",
      overview:
        "Malware often uses a Domain Generation Algorithm to produce thousands of changing domain names, so defenders cannot just block a fixed list. DGA Sentry judges a domain from its string alone: it extracts 13 lexical and statistical features, scores them with an XGBoost classifier, attributes suspicious domains to a likely DGA family with a Random Forest, and shows the features that drove each verdict. A React and TypeScript console wraps this for a security analyst, and the whole system is deployed with the console on Netlify and the API on Render.",
      technologies: ["Python", "FastAPI", "XGBoost", "Random Forest", "SHAP", "React", "TypeScript", "Vite", "Tailwind CSS", "Recharts", "Docker"],
      techGroups: [
        { label: "ML and data", items: ["scikit-learn", "XGBoost", "Random Forest", "SHAP / TreeSHAP", "MLflow", "tldextract", "wordninja"] },
        { label: "Backend", items: ["Python 3.11", "FastAPI", "dnspython", "slowapi rate limiting"] },
        { label: "Frontend", items: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Recharts"] },
        { label: "Delivery and testing", items: ["Docker Compose", "Netlify", "Render", "pytest", "Vitest", "GitHub Actions"] },
      ],
      featured: true,
      priority: 2,
      specs: ["XGBOOST + RF", "TREESHAP", "DRIFT MONITOR"],
      problem:
        "Static blocklists cannot keep up with domains generated on the fly, and a bare score gives an analyst nothing to act on. The project aims for a fast signal that needs no network call, with enough explanation to justify a block or a follow-up.",
      features: [
        { title: "Domain normalisation and validation", body: "Hostnames are pulled out of URLs, checked against RFC syntax rules and punycode-decoded. The browser mirrors the server rules for live feedback, and both are tested against one shared set of cases." },
        { title: "13-feature lexical profile", body: "Shannon entropy, Gini index, bigram log-likelihood from an n-gram model, vowel/consonant ratio and transition rate, longest consonant run, digit and hex ratios, unique-character ratio, and dictionary-word segmentation." },
        { title: "Two-stage classification", body: "An XGBoost model gives a malicious probability. Non-safe domains go to a Random Forest that attributes one of 25 DGA families." },
        { title: "Three risk tiers", body: "Safe, Suspicious or Malicious, each with a recommended action. Thresholds are calibrated on validation data." },
        { title: "Per-verdict explanation", body: "TreeSHAP surfaces the top three contributing features and their impact on the score." },
        { title: "Optional DNS telemetry", body: "An opt-in asynchronous lookup shows whether a domain resolves to active infrastructure or returns NXDOMAIN." },
        { title: "Bulk audit", body: "Upload or paste CSV, TXT or DNS-style logs, analyse them in batches and export a CSV report." },
        { title: "Metrics and drift view", body: "Model scores and a Kolmogorov–Smirnov drift check comparing a sliding window of recent traffic with the training baseline." },
        { title: "Guide and themes", body: "An About page explains how to read results and where the model fails, with deep-linkable tabs and light, dark and system themes." },
      ],
      architecture: [
        { name: "React console", role: "Investigation workbench, bulk audit, metrics-and-drift and About screens. Calls POST /predict and /predict/batch." },
        { name: "FastAPI gateway", role: "Validates requests, caps body and batch size, applies rate limiting, and runs CPU-bound inference in a thread pool so the event loop stays free." },
        { name: "LRU prediction cache", role: "A bounded, thread-safe cache keyed by domain that short-circuits repeat lookups." },
        { name: "Feature extractor", role: "Pure in-memory computation of the 13-dimensional vector, scaled before scoring." },
        { name: "Cascade models", role: "Stage 1 XGBoost probability, then Stage 2 Random Forest family attribution for non-safe domains." },
        { name: "Enrichment", role: "TreeSHAP explanations and optional DNS resolution. The drift detector receives raw feature values on the side." },
      ],
      highlights: [
        "Cascade design: cheap benign traffic exits after stage one; the family model runs only where it adds value.",
        "Explainability is part of the response, not a separate report: each prediction carries its top feature drivers.",
        "Drift monitoring uses a two-sample Kolmogorov–Smirnov test on a 2,000-sample sliding window and flags drift when p < 0.05 and KS > 0.15 (documented thresholds).",
        "Operating thresholds are computed from validation predictions, with the Malicious tier targeting a false-positive rate of 0.5% or less.",
        "Training and evaluation scripts, trained model files, architecture and evaluation write-ups, Docker setup and CI are in the repository.",
      ],
      challenges: [
        { title: "Explaining a tree ensemble", body: "TreeSHAP attributes the score to features exactly, which suits the XGBoost model and keeps explanation cost low." },
        { title: "Serving CPU-bound inference", body: "Model calls are dispatched to a thread pool and cached, so slow predictions do not block the API." },
        { title: "Detecting a decaying model", body: "A statistical drift test over live traffic gives an early signal that retraining may be needed." },
      ],
      outcomes: [
        "The deployed XGBoost model reports accuracy 0.908, precision 0.941, recall 0.871, F1 0.905 and ROC-AUC 0.968. These are the project's own figures, not independently reproduced.",
        "Deployed and usable: React console on Netlify, FastAPI service on Render.",
        "pytest backend tests and Vitest frontend tests, run by GitHub Actions.",
      ],
      notes:
        "A lexical signal only: it can miss word-joining generators and can flag legitimate names that look random. The live API is on a free Render plan, so the first request may be slow.",
      links: {
        github: "https://github.com/aniprogramer/dga-sentry",
        live: "https://dga-sentry.netlify.app/",
      },
      media: {
        hero: {
          src: "/images/projects/dga-sentry/malicious-domain-analysis.webp",
          alt: "DGA Sentry console showing a malicious verdict with TreeSHAP feature drivers and a feature breakdown chart",
          width: 1600,
          height: 1089,
        },
        screenshots: [
          {
            src: "/images/projects/dga-sentry/workbench.webp",
            alt: "DGA Sentry investigation workbench with a domain input and sample queries",
            caption: "Investigation workbench",
            width: 1600,
            height: 1089,
          },
          {
            src: "/images/projects/dga-sentry/dns-telemetry.webp",
            alt: "DGA Sentry result with live DNS telemetry",
            caption: "Optional DNS telemetry",
            width: 1600,
            height: 1089,
          },
          {
            src: "/images/projects/dga-sentry/bulk-audit.webp",
            alt: "DGA Sentry bulk audit of many domains",
            caption: "Bulk log audit",
            width: 1600,
            height: 1089,
          },
          {
            src: "/images/projects/dga-sentry/drift-dashboard.webp",
            alt: "DGA Sentry model metrics and drift dashboard",
            caption: "Model metrics and drift",
            width: 1600,
            height: 1089,
          },
        ],
        diagram: {
          src: "/images/projects/dga-sentry/architecture.webp",
          alt: "Architecture diagram: React console, FastAPI gateway with LRU cache, lexical feature extractor, XGBoost then Random Forest cascade, TreeSHAP and DNS telemetry, and a drift monitor",
          caption: "System architecture",
          width: 1800,
          height: 2096,
        },
      },
    },
    {
      slug: "saturn-escape",
      year: "2026",
      status: "Completed",
      number: "06",
      title: "Saturn Escape: Warp Run",
      subtitle: "A five-minute automated space cinematic in C++ and fixed-function OpenGL",
      category: "COMPUTER GRAPHICS / C++",
      filters: ["Graphics"],
      shortDescription:
        "Five-minute timed 3D space cinematic in C++ and OpenGL.",
      thesis:
        "Created an automated 3D space cinematic in C++ with OpenGL and freeglut: Saturn and its rings, procedural starfields, particle explosions, an asteroid field, a portal and a hyperspace tunnel, driven by a 300-second timeline.",
      overview:
        "Saturn Escape: Warp Run is a graphics assignment that plays a continuous, non-interactive 300-second film rendered live in real time. A hero ship is shown over Saturn, fights an enemy, flies through the rings and an asteroid field, is damaged, escapes through a portal and hyperspace tunnel, and arrives in a new galaxy before a white fade to \"The End\". The user only controls playback.",
      technologies: ["C++", "OpenGL", "GLUT / freeglut", "GLU"],
      techGroups: [
        { label: "Language", items: ["C++ (STL vectors, structs)"] },
        { label: "Graphics", items: ["OpenGL fixed-function pipeline", "GLU"] },
        { label: "Windowing and input", items: ["freeglut"] },
      ],
      featured: false,
      priority: 3,
      specs: ["300 S TIMELINE", "FIXED-FUNCTION GL", "60 ASTEROIDS"],
      problem:
        "A learning exercise in staging a long, timed sequence with low-level graphics calls: procedural effects, camera choreography, particles and scene transitions, all without a game engine or asset files.",
      features: [
        { title: "Nine-scene timeline", body: "Top-down view of Saturn (0–25 s), fly-by (25–35 s), dogfight (35–90 s), rings and asteroid field (90–150 s), engine damage (150–210 s), portal formation (210–230 s), hyperspace tunnel (230–270 s), new galaxy (270–290 s) and a whiteout ending (290–300 s)." },
        { title: "Saturn and rings", body: "A procedurally drawn planet body and ring system built from quad strips." },
        { title: "Procedural space effects", body: "Starfield whose warp factor stretches during hyperspace, a hyperspace tunnel, a portal and a new galaxy, all generated from code." },
        { title: "Ships, lasers and faces", body: "Hero and enemy ships with roll animation, laser fire during the dogfight, and a drawn pilot face with changing emotion." },
        { title: "Particles and asteroids", body: "A pool of 300 particles for sparks and explosions, and 60 asteroids with their own rotation." },
        { title: "Playback controls", body: "Space pauses and resumes, L skips ahead 10 seconds, J goes back 10 seconds, Esc quits. It starts full screen with an on-screen timer." },
      ],
      architecture: [
        { name: "Main loop", role: "A 16 ms freeglut timer advances the clock and requests a redraw." },
        { name: "Timeline in display()", role: "Branches on the current time to pick the scene, interpolating camera and object positions with lerp helpers." },
        { name: "Physics update", role: "updatePhysics() advances particles and asteroids each frame." },
        { name: "Scene draw functions", role: "Separate routines for Saturn, ships, lasers, portal, tunnel, galaxy and starfield, drawn with glBegin/glEnd." },
      ],
      highlights: [
        "Single-file program of about 1,050 lines (main6.cpp) with no external assets.",
        "Time-based design: one clock drives everything, which is what makes pause and seek work.",
        "Immediate-mode rendering (glBegin/glEnd) in the fixed-function pipeline: no shaders or vertex buffers.",
      ],
      challenges: [
        { title: "Scene transitions", body: "Scenes hand off at fixed timestamps, with interpolated camera paths so the cut from isometric view to fly-by is seamless." },
        { title: "Seeking in a stateful scene", body: "Because effects derive from the clock, jumping 10 seconds forwards or back stays consistent with the visible scene." },
      ],
      outcomes: [
        "A complete, self-contained cinematic with no dependencies beyond OpenGL and freeglut.",
        "Frame rate and runtime accuracy were not measured.",
      ],
      notes:
        "Native desktop program, not a web app. The images are frames rendered from the source; no recording or live demo is published.",
      links: {
        github: "https://github.com/aniprogramer/Saturn-Escape---Warp-Run-OpenGL-Assignment",
      },
      media: {
        hero: { src: "/images/projects/saturn-escape/saturn.webp", alt: "Saturn and its rings rendered in OpenGL with the mission timer", width: 1600, height: 1061 },
        screenshots: [
          { src: "/images/projects/saturn-escape/dogfight.webp", alt: "Hero ship in a laser dogfight with Saturn behind", width: 1600, height: 1061, caption: "Dogfight" },
          { src: "/images/projects/saturn-escape/portal.webp", alt: "Ship entering a glowing blue portal", width: 1600, height: 1061, caption: "Portal" },
          { src: "/images/projects/saturn-escape/hyperspace.webp", alt: "Hyperspace tunnel of blue light streaks", width: 1600, height: 1061, caption: "Hyperspace" },
          { src: "/images/projects/saturn-escape/ending.webp", alt: "The End title card", width: 1600, height: 1061, caption: "Ending" },
        ],
      },
    },
  ] as Project[],
  experience: [
    {
      company: "Datavex AI",
      role: "SOFTWARE ENGINEERING INTERN",
      period: "2026",
      range: "Mar 2026 – Nov 2026",
      type: "Internship",
      description: [
        "Developed full-stack features for an enterprise healthcare orchestration platform using Next.js, FastAPI, PostgreSQL and Docker.",
        "Built role-based administrative portals and multi-service modules with secure backend API integration, session handling and structured validation.",
        "Implemented containerized microservice workflows and shared UI and authentication components following clean architecture standards.",
      ],
    },
    {
      company: "Sahyadri College of Engineering and Management",
      role: "B.E. COMPUTER SCIENCE AND ENGINEERING",
      period: "2023",
      range: "2023 – Present",
      type: "Education",
      description: [
        "Pursuing a Bachelor's degree in Computer Science and Engineering with specialization in AI and ML.",
        "Participated in the GDG on Campus Solution Challenge and selected for SIH 2025.",
        "Secured Top 3 positions across 4 hackathons.",
        "CGPA 9.28.",
      ],
    },
    {
      company: "PM SHRI Kendriya Vidyalaya No.1, Panambur",
      role: "HIGHER SECONDARY (CLASS XII)",
      period: "2022",
      range: "Passed 2022 · Mangaluru",
      type: "Education",
      description: ["Completed Class XII with 76.5%."],
    },
    {
      company: "PM SHRI Kendriya Vidyalaya No.1, Nausenabaugh",
      role: "SECONDARY SCHOOL (CLASS X)",
      period: "2020",
      range: "Passed 2020 · Visakhapatnam",
      type: "Education",
      description: ["Completed Class X with 86.5%."],
    },
  ] as Experience[],
};

/** Array order in `portfolioData.projects` is the canonical order for the listing and Previous/Next. */
export const getProjects = () => portfolioData.projects;

export const getFeaturedProjects = () => portfolioData.projects.filter((p) => p.featured);

export const getProjectBySlug = (slug: string) =>
  portfolioData.projects.find((p) => p.slug === slug);

export function getAdjacentProjects(slug: string) {
  const i = portfolioData.projects.findIndex((p) => p.slug === slug);
  return {
    prev: i > 0 ? portfolioData.projects[i - 1] : null,
    next: i >= 0 && i < portfolioData.projects.length - 1 ? portfolioData.projects[i + 1] : null,
  };
}
