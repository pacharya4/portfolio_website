
export const projects = [
  {
    id: "ecovision-ai",
    title: "EcoVision AI",
    tagline:
      "Predicting vegetation stress and groundwater contamination risks from satellite imagery",
    year: "2025",
    role: "ML Research Intern",
    techStack: ["Python", "Google Earth Engiene API", "PostgreSQL", "CNN", "ViT"],

    // From resume:
    problem:
      "Monitoring groundwater contamination and vegetation stress around DOE monitoring wells is difficult to do consistently across large geographic areas.",

    // High-level solution summary
    solution:
      "Built an AI-driven framework using Google Earth Engine, Sentinel-2 imagery, and USGS well data which helped people to predict vegetation stress and contamination risk zones for further crops production.",

    // “Key Features”
    features: [
      "Integrated Google Earth Engine, Sentinel-2 satellite imagery, and USGS well data to model vegetation stress and contamination risk for further crops production.",
      "Trains ResNet CNNs and Vision Transformer architectures via transfer learning for precise detection of vegetation stress zones in soil data.",
      "Generates interpretable vegetation-stress risk maps validated against DOE well water data, improving predictive reliability by ~25% and supporting long-term groundwater monitoring."
    ],

    
    contribution: "",

    // Tools section at the bottom of the modal
    tools: [
      "Python",
      "Google Earth Engine API",
      "PostgreSQL",
      "Convolutional Neural Networks (CNN)",
      "Vision Transformers (ViT)"
    ],

    githubUrl: "https://github.com/your-username/ecovision-ai",
    liveUrl: "",
    image: ""
  },
  
    {
      id: "legal-contract-summarizer",
      title: "AI Legal Contract Summarizer",
      tagline: "Summarizes long contracts into clear bullet points",
      year: "2024",
      role: "Full-stack Project",
      techStack: ["React", "Node.js", "OpenAI API", "AWS", "Docker"],
      problem:
        "Reading legal documents is inefficient for students, freelancers, and small businesses.",
      solution:
        "A web app that lets users upload a PDF and generates a structured summary with key risks, deadlines, and responsibilities.",
      features: [
        "Document upload and parsing",
        "AI-powered clause extraction",
        "Risk classification and bullet-point summaries",
        "Downloadable summary reports"
      ],
      contribution:
        "Developed the frontend in React, built REST APIs in Node.js, and integrated OpenAI for content summarization.",
      tools: ["Express", "TypeScript", "GitHub"],
      githubUrl: "https://github.com/your-username/legal-contract-summarizer",
      liveUrl: "",
      image: ""
    },
  
    {
      id: "d90-calculator",
      title: "Viral D90 UV Inactivation Calculator",
      tagline: "Predicts UV exposure required for viral RNA deactivation",
      year: "2024",
      role: "Backend Developer",
      techStack: ["Python", "Flask", "RESTAPIs", "Data Visualization"],
      problem:
        "Scientists often estimate D90 values manually, which can introduce error into UV-based disinfection studies.",
      solution:
        "A tool that calculates UV D90 based on viral sequence characteristics, improving repeatability and estimation accuracy.",
      features: [
        "Sequence preprocessing and validation",
        "Model-based D90 prediction",
        "Confidence score reporting",
        "PDF report export"
      ],
      contribution:
        "Designed the model pipeline, implemented Flask backend routes, and automated report generation.",
      tools: ["Flask", "Pandas", "NumPy"],
      githubUrl: "https://github.com/your-username/d90-uv-calculator",
      liveUrl: "",
      image: ""
    },
  
    {
      id: "peermeet",
      title: "PeerMeet – Student Connection Platform",
      tagline:
        "Real-time encrypted communication for students using SignalR and WebRTC",
      year: "2023",
      role: "Backend & Realtime Systems Developer",
      techStack: ["C#", "ASP.NET Core", "SignalR", "WebRTC", "JavaScript", "Azure"],
      problem:
        "Students struggle to find responsive and secure study collaboration spaces where they can communicate instantly and work together in real-time.",
      solution:
        "A web platform that enables secure peer-to-peer video calling, messaging, and study rooms through a real-time signaling backend built with C# and SignalR.",
      features: [
        "Created a backend in C# using ASP.NET Core with SignalR for real-time signaling and chat.",
        "Integrated WebRTC for peer-to-peer encrypted video streams and used JavaScript for dynamic frontend UI.",
        "Deployed on Azure App Services with CI/CD configured via GitHub Actions.",
        "Supported 50+ concurrent users, praised for security and responsiveness in university use."
      ],
      contribution: "",
      tools: ["C#", ".NET Core", "WebRTC", "JavaScript", "Azure"],
      githubUrl: "https://github.com/your-username/peermeet",
      liveUrl: "",
      image: ""
    },
    
  
    {
      id: "portfolio-site",
      title: "Personal Portfolio Website",
      tagline: "Responsive UI portfolio with modals and scroll animations",
      year: "2025",
      role: "Designer + Frontend Developer",
      techStack: ["React", "Vite", "CSS"],
      problem:
        "Needed a clean, modern place to showcase my AI research, web apps, and contact information.",
      solution:
        "Designed and developed a responsive portfolio with project modals, smooth scrolling, animations, and resume download.",
      features: [
        "Project popup modals with GitHub links",
        "Scroll-triggered animations",
        "Contact form and social profiles"
      ],
      contribution:
        "Designed the UI/UX, implemented responsive layout, built modular components and custom animations.",
      tools: ["React", "Vite", "Custom CSS"],
      githubUrl: "https://github.com/your-username/portfolio-website",
      liveUrl: "",
      image: ""
    }
  ];
  