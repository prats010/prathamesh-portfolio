export interface Certificate {
  name: string;
  issuer: string;
  awarded: string;
  description: string;
  skills: string[];
  image: string;
  verifyLink: string;
  projectsLink?: string;
}

export const certificates: Certificate[] = [
  {
    name: "CS50's Introduction to Artificial Intelligence with Python",
    issuer: "Harvard University",
    awarded: "2026, Cambridge, Massachusetts",
    description: "Completed Harvard's CS50 AI course, building 12 hands-on projects covering search algorithms, knowledge representation, uncertainty, optimization, machine learning, neural networks, and NLP — all implemented in Python.",
    skills: ["Search Algorithms", "Knowledge Representation", "Machine Learning", "Neural Networks", "NLP", "Python"],
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80",
    verifyLink: "https://cs50.harvard.edu/certificates/cba1be84-e136-4b9e-825c-2a7587f0ce56",
    projectsLink: "https://github.com/prats010/Harvard_Projects",
  },
  {
    name: "Artificial Intelligence Fundamentals",
    issuer: "IBM SkillsBuild",
    awarded: "IBM",
    description: "Completed IBM's AI Fundamentals program covering core AI domains including NLP, computer vision, machine learning, deep learning, neural networks, chatbot development, and AI ethics. Gained hands-on exposure to running AI models using IBM Watson Studio.",
    skills: ["NLP", "Computer Vision", "Machine Learning", "Deep Learning", "Chatbots", "AI Ethics"],
    image: "https://images.credly.com/images/82b908e1-fdcd-4785-9d32-97f11ccbcf08/linkedin_thumb_image.png",
    verifyLink: "https://www.credly.com/badges/46231246-e92e-41c1-9b2b-24c9ee175fe5/public_url",
  },
  {
    name: "Prompt Design in Vertex AI Skill Badge",
    issuer: "Google Cloud",
    awarded: "Google",
    description: "Completed Google Cloud's Prompt Design in Vertex AI badge covering prompt engineering, image analysis, and multimodal generative techniques. Applied Gemini models to real-world marketing scenarios — crafting effective prompts and guiding GenAI output within the Vertex AI platform.",
    skills: ["Prompt Engineering", "Image Analysis", "Generative AI", "Gemini Models", "Vertex AI"],
    image: "https://images.credly.com/images/cef82b2e-970a-4318-8e59-c3e26b7f5c19/linkedin_thumb_image.png",
    verifyLink: "https://www.credly.com/badges/99778180-f630-4a81-a88c-15657c24cf22/public_url",
  }
];
