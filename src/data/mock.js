// Mock data for AI/ML Engineering Portfolio

export const personalInfo = {
  name: "Alex Chen",
  title: "AI/ML Engineering Student",
  tagline: "Building intelligent systems that solve real-world problems through data-driven decision making",
  university: "University of Technology",
  year: "3rd Year Computer Science",
  about: "I'm an engineering student specializing in artificial intelligence and machine learning. My approach centers on understanding complex problems, breaking them down systematically, and building robust solutions. I focus on the engineering fundamentals that make ML systems reliable, scalable, and maintainable in production environments.",
  email: "alex.chen@example.com",
  github: "https://github.com/alexchen",
  linkedin: "https://linkedin.com/in/alexchen"
};

export const projects = [
  {
    id: 1,
    title: "Predictive Maintenance System",
    category: "Machine Learning",
    problem: "Manufacturing equipment failures cause unexpected downtime, costing companies millions annually. Traditional maintenance schedules are inefficient and reactive.",
    approach: "Developed a time-series forecasting model using LSTM networks to predict equipment failures 48 hours in advance. Implemented feature engineering on sensor data (temperature, vibration, pressure) and used attention mechanisms to identify critical failure patterns.",
    techStack: ["Python", "TensorFlow", "Pandas", "PostgreSQL", "Docker"],
    outcome: "Achieved 87% accuracy in failure prediction with 12% false positive rate. Deployed system reduced unplanned downtime by 34% in pilot testing phase.",
    metrics: [
      { label: "Accuracy", value: "87%" },
      { label: "Downtime Reduction", value: "34%" },
      { label: "False Positives", value: "12%" }
    ]
  },
  {
    id: 2,
    title: "Document Classification Pipeline",
    category: "Natural Language Processing",
    problem: "Legal firm processing 10,000+ documents monthly with manual categorization creating bottlenecks and inconsistent classification accuracy.",
    approach: "Built end-to-end NLP pipeline using transformer-based models (BERT) fine-tuned on legal documents. Implemented multi-label classification with attention visualization to ensure interpretability. Designed batch processing system with queue management.",
    techStack: ["Python", "PyTorch", "Hugging Face", "FastAPI", "Redis", "AWS"],
    outcome: "Processing time reduced from 15 minutes to 8 seconds per document. Classification accuracy at 94% across 23 document categories.",
    metrics: [
      { label: "Speed Improvement", value: "112x" },
      { label: "Accuracy", value: "94%" },
      { label: "Categories", value: "23" }
    ]
  },
  {
    id: 3,
    title: "Real-Time Object Detection for Warehouse Automation",
    category: "Computer Vision",
    problem: "Warehouse inventory tracking relies on manual scanning, leading to errors and inefficiency in high-volume distribution centers.",
    approach: "Implemented YOLOv8 model optimized for edge deployment on NVIDIA Jetson devices. Created custom dataset with 15,000 annotated images of warehouse items. Applied model quantization and pruning to achieve real-time inference.",
    techStack: ["Python", "PyTorch", "OpenCV", "ONNX", "TensorRT", "CUDA"],
    outcome: "Achieved 45 FPS inference speed on edge hardware with 91% mAP. System tracks 200+ SKUs with 98% identification accuracy.",
    metrics: [
      { label: "Inference Speed", value: "45 FPS" },
      { label: "mAP", value: "91%" },
      { label: "SKU Accuracy", value: "98%" }
    ]
  }
];

export const skills = {
  programming: ["Python", "SQL", "JavaScript", "C++", "Bash"],
  mlFrameworks: ["TensorFlow", "PyTorch", "scikit-learn", "Hugging Face", "Keras"],
  tools: ["Docker", "Git", "AWS", "PostgreSQL", "MongoDB", "Redis"],
  concepts: [
    "Deep Learning",
    "Computer Vision",
    "NLP",
    "Time Series Forecasting",
    "Model Optimization",
    "MLOps",
    "Data Engineering",
    "System Design"
  ]
};

export const experience = [
  {
    id: 1,
    role: "ML Engineering Intern",
    company: "TechCorp AI Division",
    period: "Summer 2024",
    points: [
      "Built data preprocessing pipeline processing 2M+ records daily",
      "Optimized inference latency by 40% through model quantization",
      "Contributed to production ML monitoring dashboard"
    ]
  },
  {
    id: 2,
    role: "Research Assistant",
    company: "University AI Lab",
    period: "2023 - Present",
    points: [
      "Researching efficient attention mechanisms for transformer models",
      "Published findings at regional ML conference",
      "Reduced training time by 25% through optimization techniques"
    ]
  }
];
