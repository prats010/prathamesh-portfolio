# Prathamesh - Portfolio Information
*This file contains the core portfolio data, skills, biography, and project details exported from the current portfolio.*

## 1. Basic Information
- **Name:** Prathamesh
- **Headline/Role:** AI/ML Enthusiast · Building intelligent solutions
- **Location:** Currently based in Pune · Hometown: Nashik, Maharashtra
- **Resume Link/File:** `/resume.pdf`

## 2. Professional Summary (Bio)
I'm an AI/ML enthusiast driven by curiosity and the challenge of solving problems that don't have obvious answers. Whether it's building models, optimizing algorithms, or diving deep into research, I don't stop until I uncover a clear and meaningful solution. I enjoy exploring the 'why' behind systems just as much as the 'how,' and I believe that every problem has a root that reveals itself when you're willing to think deeper.

### Key Stats to Display
- **Harvard CS50 AI:** Certified
- **Major Projects:** 3+
- **Technologies Used:** 15+
- **Focus Area:** AI/ML

---

## 3. Skills & Technologies

### AI & Machine Learning
Python, TensorFlow, scikit-learn, NumPy, Pandas, Machine Learning, Neural Networks, Feature Engineering

### Data Science
SQL, Jupyter Notebook, Data Visualization, Statistical Analysis, EDA, Model Evaluation

### Web Development
React, JavaScript, Firebase, API Integration, Full-Stack Development, Responsive Design

### AI Development
Prompt Engineering, Generative AI, NLP, Custom ML Models, Conversational AI

### Tools & Practices
Git & GitHub, CI/CD Pipelines, Problem Solving, Research, Agile Development

---

## 4. Projects

### 1. MindBridge AI
**Tagline:** AI-powered mental health support with custom ML model
- **Description:** Comprehensive mental health web application featuring a custom-trained machine learning model for conversational therapy. The platform combines personality assessment, multilingual support, and personalized AI-driven mental health support through an intuitive interface, making professional-grade therapy tools accessible to users regardless of location or language barriers.
- **Technologies:** React, Firebase, Custom ML Model, JavaScript, NLP, CI/CD
- **Links:** [GitHub Repo](https://github.com/prats010/mindbridge-v2) | [Live Demo](https://mindbridge-v2-18fa8.web.app)
- **Top Achievement:** Built end-to-end mental health platform with custom-trained conversational AI model and multilingual support
- **Key Features:**
  - Custom-trained ML model for conversational therapy
  - Personality assessment using standardized psychological tests
  - Multilingual support (English, Hindi, Marathi)
  - Real-time chat interface with AI-driven responses
  - User authentication and profile management via Firebase
  - Crisis detection and emergency contact system
  - Chat history with session management
  - CI/CD pipeline for automated deployments
- **Challenges Overcome:**
  - Training a conversational AI model from scratch to handle sensitive mental health topics
  - Implementing real-time multilingual support across the entire application
  - Building a crisis detection system that accurately identifies users in distress
  - Optimizing Firebase queries for efficient chat history retrieval

### 2. Titanic Survival Prediction
**Tagline:** End-to-end ML pipeline with 83.7% accuracy
- **Description:** Complete machine learning pipeline using Python, Pandas, and Scikit-learn, demonstrating best practices in data science workflow. Performed comprehensive exploratory data analysis (EDA), engineered 12+ features including family size, age groups, fare per person, and title extraction from names. Compared three classification models to predict passenger survival with optimal performance.
- **Technologies:** Python, Pandas, Scikit-learn, Matplotlib, Seaborn, Jupyter
- **Links:** [GitHub Repo](https://github.com/prats010/Titanic-Survival-Prediction)
- **Top Achievement:** Achieved 83.7% accuracy using Random Forest with ROC-AUC of 0.895
- **Key Features:**
  - Comprehensive Exploratory Data Analysis (EDA) with visualizations
  - 12+ engineered features (family size, age groups, fare per person, title extraction)
  - Model comparison: Logistic Regression, Random Forest, Gradient Boosting
  - ROC-AUC analysis and confusion matrix evaluation
  - Hyperparameter tuning for optimal model performance
  - Clean, documented Jupyter Notebook workflow
- **Challenges Overcome:**
  - Handling missing data in age and cabin features with intelligent imputation
  - Engineering meaningful features from raw passenger data
  - Preventing overfitting while maximizing prediction accuracy
  - Balancing model complexity with interpretability

### 3. Harvard CS50 AI Projects
**Tagline:** Comprehensive AI foundations covering 7+ domains
- **Description:** Complete implementation of Harvard's CS50 Introduction to Artificial Intelligence with Python course. Built intelligent systems using search algorithms (DFS, BFS, A*, Minimax with Alpha-Beta Pruning), knowledge representation with logical inference, probabilistic reasoning with Bayes' Rule, optimization techniques, machine learning models, neural networks with TensorFlow, and natural language processing applications.
- **Technologies:** Python, TensorFlow, NumPy, scikit-learn, Search Algorithms, Neural Networks
- **Links:** [GitHub Repo](https://github.com/prats010/Harvard_Projects) | [Certificate](https://cs50.harvard.edu/certificates/cba1be84-e136-4b9e-825c-2a7587f0ce56)
- **Top Achievement:** Harvard CS50 AI Certificate — Completed all coursework covering 7+ AI domains
- **Key Features:**
  - Search Algorithms: DFS, BFS, A*, Minimax with Alpha-Beta Pruning
  - Knowledge Representation: Propositional logic and inference
  - Probabilistic Reasoning: Bayesian networks and Bayes' Rule
  - Optimization: Constraint satisfaction problems
  - Machine Learning: k-Nearest Neighbors, Perceptron
  - Neural Networks: TensorFlow, backpropagation, gradient descent
  - Natural Language Processing: Text classification and parsing
- **Challenges Overcome:**
  - Implementing Alpha-Beta Pruning for efficient game tree search
  - Building probabilistic models with proper conditional independence
  - Training neural networks with TensorFlow for image classification
  - Parsing and understanding natural language with formal grammars

---

## 5. My Inspirations (Idols)
*Legends who inspire my journey and work ethic.*

### 1. Max Verstappen
- **Description:** Formula 1 World Champion • Red Bull Racing
- **Quote:** "The only place that matters is first."

### 2. Rohit Sharma
- **Description:** Indian Cricket Captain • The Hitman
- **Quote:** "Believe in yourself and your abilities, and the world will believe in you."

### 3. Lionel Messi
- **Description:** World Cup Champion • The GOAT
- **Quote:** "You have to fight to reach your dream. You have to sacrifice and work hard for it."

---

## 6. AI Generation Prompts (For Recreating Key Features)

*Use the following technical specifications/prompts if you are having an AI assistant recreate the exact interactions from the original portfolio.*

### A. The 3D Helmet Hero Section (Scroll Hijack & Zoom)
**Prompt to AI:** 
"I want to build a Hero Section in Next.js using the Unicorn Studio SDK for a 3D model. 
1. Embed the Unicorn Studio script via a script tag (`https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v2.1.6/dist/unicornStudio.umd.js`).
2. Initialize it in a `useEffect` using `UnicornStudio.init()`.
3. Render the 3D model in a container using `<div data-us-project="mJWz0uhHE3AhCuNSovf3" style="width: 100%; height: 100%;"></div>`.
4. **Scroll Hijack Logic:** Prevent default window scrolling initially. Listen to the `wheel` and `touchmove` events to update a `scrollProgress` state from 0 to 1.
5. **Zoom-Out Effect:** Once `scrollProgress` reaches 1, re-enable normal document scrolling. As `scrollProgress` increases from 0 to 1, use inline styles to transition an outer wrapper's CSS `transform: scale(..)` from 1.25 down to 0.92 (or 1.0 to 0.95 on mobile), and `border-radius` from 0px up to 32px.
6. **Watermark Removal:** Include a `setInterval` & `MutationObserver` combo in the `useEffect` to find and `.remove()` any DOM elements, `a` tags, or `img` tags associated with *.unicorn.studio* or watermarks."

### B. The Idols Card Stack
**Prompt to AI:** 
"I want to build an animated 'Idol Card Stack' using Framer Motion (similar to Aceternity UI's Card Stack).
1. Create a `CardStack` component that accepts an array of objects: `{id, title, description, quote, imageSrc}`.
2. Use React state to track the active items array. The cards should be absolutely positioned on top of each other.
3. Map over the array and render each card using `<motion.div>`. Provide dynamic `top` spacing, `scale` down, and lower `z-index` values for the cards that are sitting 'behind' the front card in the stack.
4. **Auto-play:** Setup a `useEffect` with a `setInterval` (e.g., every 3000ms) that takes the first item of the array and moves it to the end of the array, triggering a Framer Motion layout transition.
5. Make sure the cards are fully responsive, narrowing their fixed width and height on mobile screens to avoid breaking the layout, and use a dark glassmorphism styling for the card backgrounds."
