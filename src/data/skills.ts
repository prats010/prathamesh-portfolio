export interface SkillCategory {
  category: string;
  skills: string[];
}

export const skills: SkillCategory[] = [
  {
    category: "AI & Machine Learning",
    skills: [
      "Python",
      "TensorFlow",
      "scikit-learn",
      "NumPy",
      "Pandas",
      "Machine Learning",
      "Neural Networks",
      "Feature Engineering",
    ],
  },
  {
    category: "Data Science",
    skills: [
      "SQL",
      "Jupyter Notebook",
      "Data Visualization",
      "Statistical Analysis",
      "EDA",
      "Model Evaluation",
    ],
  },
  {
    category: "Web Development",
    skills: [
      "React",
      "JavaScript",
      "Firebase",
      "API Integration",
      "Full-Stack Development",
      "Responsive Design",
    ],
  },
  {
    category: "AI Development",
    skills: [
      "Prompt Engineering",
      "Generative AI",
      "NLP",
      "Custom ML Models",
      "Conversational AI",
    ],
  },
  {
    category: "Tools & Practices",
    skills: [
      "Git & GitHub",
      "CI/CD Pipelines",
      "Problem Solving",
      "Research",
      "Agile Development",
    ],
  },
];
