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
];
