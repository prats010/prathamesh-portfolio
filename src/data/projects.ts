export interface Project {
  name: string;
  tagline: string;
  description: string;
  technologies: string[];
  github: string;
  liveDemo?: string;
  certificate?: string;
  achievement: string;
  image: string;
  // Extended info from GitHub
  githubDetails: {
    language: string;
    stars: number;
    forks: number;
    createdAt: string;
    updatedAt: string;
    size: string;
  };
  // Richer details for the modal view
  features: string[];
  challenges: string[];
}

export const projects: Project[] = [
  {
    name: "MindBridge AI",
    tagline: "AI-powered mental health support with custom ML model",
    description:
      "Comprehensive mental health web application featuring a custom-trained machine learning model for conversational therapy. The platform combines personality assessment, multilingual support, and personalized AI-driven mental health support through an intuitive interface, making professional-grade therapy tools accessible to users regardless of location or language barriers.",
    technologies: ["React", "Firebase", "Custom ML Model", "JavaScript", "NLP", "CI/CD"],
    github: "https://github.com/prats010/mindbridge-v2",
    liveDemo: "https://mindbridge-v2-18fa8.web.app",
    achievement:
      "Built end-to-end mental health platform with custom-trained conversational AI model and multilingual support",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
    githubDetails: {
      language: "JavaScript",
      stars: 2,
      forks: 0,
      createdAt: "Mar 2026",
      updatedAt: "Mar 2026",
      size: "41.9 MB",
    },
    features: [
      "Custom-trained ML model for conversational therapy",
      "Personality assessment using standardized psychological tests",
      "Multilingual support (English, Hindi, Marathi)",
      "Real-time chat interface with AI-driven responses",
      "User authentication and profile management via Firebase",
      "Crisis detection and emergency contact system",
      "Chat history with session management",
      "CI/CD pipeline for automated deployments",
    ],
    challenges: [
      "Training a conversational AI model from scratch to handle sensitive mental health topics",
      "Implementing real-time multilingual support across the entire application",
      "Building a crisis detection system that accurately identifies users in distress",
      "Optimizing Firebase queries for efficient chat history retrieval",
    ],
  },
  {
    name: "Titanic Survival Prediction",
    tagline: "End-to-end ML pipeline with 83.7% accuracy",
    description:
      "Complete machine learning pipeline using Python, Pandas, and Scikit-learn, demonstrating best practices in data science workflow. Performed comprehensive exploratory data analysis (EDA), engineered 12+ features including family size, age groups, fare per person, and title extraction from names. Compared three classification models to predict passenger survival with optimal performance.",
    technologies: ["Python", "Pandas", "Scikit-learn", "Matplotlib", "Seaborn", "Jupyter"],
    github: "https://github.com/prats010/Titanic-Survival-Prediction",
    achievement: "Achieved 83.7% accuracy using Random Forest with ROC-AUC of 0.895",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    githubDetails: {
      language: "Jupyter Notebook",
      stars: 0,
      forks: 0,
      createdAt: "Dec 2025",
      updatedAt: "Feb 2026",
      size: "1.9 MB",
    },
    features: [
      "Comprehensive Exploratory Data Analysis (EDA) with visualizations",
      "12+ engineered features (family size, age groups, fare per person, title extraction)",
      "Model comparison: Logistic Regression, Random Forest, Gradient Boosting",
      "ROC-AUC analysis and confusion matrix evaluation",
      "Hyperparameter tuning for optimal model performance",
      "Clean, documented Jupyter Notebook workflow",
    ],
    challenges: [
      "Handling missing data in age and cabin features with intelligent imputation",
      "Engineering meaningful features from raw passenger data",
      "Preventing overfitting while maximizing prediction accuracy",
      "Balancing model complexity with interpretability",
    ],
  },
  {
    name: "Harvard CS50 AI Projects",
    tagline: "Comprehensive AI foundations covering 7+ domains",
    description:
      "Complete implementation of Harvard's CS50 Introduction to Artificial Intelligence with Python course. Built intelligent systems using search algorithms (DFS, BFS, A*, Minimax with Alpha-Beta Pruning), knowledge representation with logical inference, probabilistic reasoning with Bayes' Rule, optimization techniques, machine learning models, neural networks with TensorFlow, and natural language processing applications.",
    technologies: ["Python", "TensorFlow", "NumPy", "scikit-learn", "Search Algorithms", "Neural Networks"],
    github: "https://github.com/prats010/Harvard_Projects",
    certificate: "https://cs50.harvard.edu/certificates/cba1be84-e136-4b9e-825c-2a7587f0ce56",
    achievement: "Harvard CS50 AI Certificate — Completed all coursework covering 7+ AI domains",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80",
    githubDetails: {
      language: "Python",
      stars: 0,
      forks: 0,
      createdAt: "Feb 2026",
      updatedAt: "Feb 2026",
      size: "416 KB",
    },
    features: [
      "Search Algorithms: DFS, BFS, A*, Minimax with Alpha-Beta Pruning",
      "Knowledge Representation: Propositional logic and inference",
      "Probabilistic Reasoning: Bayesian networks and Bayes' Rule",
      "Optimization: Constraint satisfaction problems",
      "Machine Learning: k-Nearest Neighbors, Perceptron",
      "Neural Networks: TensorFlow, backpropagation, gradient descent",
      "Natural Language Processing: Text classification and parsing",
    ],
    challenges: [
      "Implementing Alpha-Beta Pruning for efficient game tree search",
      "Building probabilistic models with proper conditional independence",
      "Training neural networks with TensorFlow for image classification",
      "Parsing and understanding natural language with formal grammars",
    ],
  },
  {
    name: "JobForge AI",
    tagline: "AI-powered job scanner, CV tailor, and application tracker",
    description: "JOBFORGE doesn't just list jobs — it hunts them, scores your fit, rewrites your CV, and tracks every application. Built for Data Science, ML, and AI roles. Features a fully automated scanner, Groq AI-powered evaluation, ATS-friendly CV tailoring, Kanban board tracker, and AI interview prep.",
    technologies: ["React", "Vite", "TailwindCSS", "Python", "FastAPI", "PostgreSQL", "Groq AI"],
    github: "https://github.com/prats010/jobforge",
    liveDemo: "https://jobforge-swart.vercel.app/",
    achievement: "Automated job hunting pipeline powered by Groq LLM with ATS-friendly CV rewriting",
    image: "/images/projects/jobforge.png",
    githubDetails: {
      language: "Python/TypeScript",
      stars: 0,
      forks: 0,
      createdAt: "Recent",
      updatedAt: "Recent",
      size: "N/A",
    },
    features: [
      "Job Scanner: Automatically scans multiple sources & discovers opportunities",
      "AI Evaluator: Powered by Groq LLM — scores jobs against profile",
      "CV Tailor: AI rewrites base resume per job posting (keyword-optimized)",
      "App Tracker: Kanban board for tracking applications",
      "Interview Prep: AI-generated tailored interview questions",
    ],
    challenges: [
      "Integrating Groq LLM for real-time resume rewriting and evaluation",
      "Building a reliable background scanner for job sources",
      "Designing a seamless full-stack architecture with FastAPI and React",
    ],
  },
  {
    name: "F1 Winners EDA",
    tagline: "Exploratory Data Analysis of F1 races (1950-2024)",
    description: "Comprehensive Exploratory Data Analysis (EDA) on Formula 1 race winners dataset spanning 74 years (1,110 races). Features data cleaning, statistical analysis, outlier detection, and temporal trend visualization. Identified 65 outliers including the historic 200-lap Indianapolis 500 races.",
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Scikit-learn"],
    github: "https://github.com/prats010/Formula-1-Winners-Exploratory-Data-Analysis-EDA",
    achievement: "Processed 1,110 races with 99.73% data completeness and extracted temporal features",
    image: "/images/projects/f1.png",
    githubDetails: {
      language: "Python",
      stars: 0,
      forks: 0,
      createdAt: "Oct 2025",
      updatedAt: "Oct 2025",
      size: "N/A",
    },
    features: [
      "Complete dataset cleaning (0.27% missing values resolved)",
      "Descriptive statistics and distribution analysis (Skewness handling)",
      "Outlier Detection (IQR & Z-Score methods)",
      "Data Transformation (StandardScaler, Log transformation, Label encoding)",
      "Temporal Analysis (128% increase in racing frequency)",
    ],
    challenges: [
      "Handling extreme outliers like the Indianapolis 500 (200 laps) properly",
      "Standardizing lap counts across different racing eras",
      "Preparing data specifically for machine learning models",
    ],
  },
  {
    name: "SnapRelay",
    tagline: "Self-hosted, passphrase-protected micro-transfer tool",
    description: "A minimal, self-hosted file transfer dashboard. No accounts. No bloat. Just your passphrase and your files. Upload or retrieve files securely. Files are stored on Supabase and automatically cleaned up every night via a Vercel cron job.",
    technologies: ["Next.js 16", "TypeScript", "Tailwind CSS v4", "Supabase", "bcrypt", "Google Gemini API"],
    github: "https://github.com/prats010/snaprelay",
    liveDemo: "https://snaprelay.vercel.app",
    achievement: "Built a zero-signup, edge-deployed file transfer tool with auto-cleanup",
    image: "/images/projects/snaprelay.png",
    githubDetails: {
      language: "TypeScript",
      stars: 0,
      forks: 0,
      createdAt: "Recent",
      updatedAt: "Recent",
      size: "N/A",
    },
    features: [
      "Passphrase-based authentication using bcrypt hashing",
      "Drag-and-drop file uploads with react-dropzone",
      "Supabase Storage integration for secure file handling",
      "Inline file preview (images, videos, PDFs, code)",
      "Automatic daily cleanup via Vercel cron jobs",
    ],
    challenges: [
      "Creating a secure auth flow without traditional user accounts",
      "Handling large file uploads to Supabase efficiently",
      "Implementing inline previews for 50+ file extensions",
    ],
  },
  {
    name: "Fixr",
    tagline: "AI-Powered Guest Complaint Management for Budget Hotels",
    description: "Modern web application revolutionizing how budget hotels handle complaints. Guests scan a QR code to report issues directly via a PWA. Staff receive instant updates on a live dashboard equipped with a Gemini AI co-pilot that suggests actionable steps for resolution.",
    technologies: ["Next.js 16", "React 19", "Supabase", "Google Gemini API", "JWT", "Chart.js"],
    github: "https://github.com/prats010/fixr",
    liveDemo: "https://fixr-eight.vercel.app/",
    achievement: "Migrated from Prisma to Supabase for scalable, multi-hotel architecture",
    image: "/images/projects/fixr.png",
    githubDetails: {
      language: "TypeScript",
      stars: 0,
      forks: 0,
      createdAt: "Recent",
      updatedAt: "Recent",
      size: "N/A",
    },
    features: [
      "QR code-based friction-less complaint reporting for guests (No App)",
      "Live Front-Desk Dashboard for real-time ticket management",
      "AI Co-Pilot (Gemini) for context-aware resolution suggestions",
      "Owner Analytics dashboard with Chart.js visualization",
      "Role-based JWT authentication (Staff vs Owners)",
    ],
    challenges: [
      "Migrating the entire backend from Prisma to Supabase",
      "Generating unique, secure QR codes for room access points",
      "Structuring real-time updates for the staff dashboard",
    ],
  },
];
