export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  features?: string[];
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  image: string;
}

export interface SkillCategory {
  category: string;
  skills: { name: string; level: number; iconName?: string }[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  faculty: string;
  period: string;
  status: string;
  coursework: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  badge: string;
  skills: string[];
  certificateUrl?: string;   // path inside /public, e.g. "/certificates/python.jpg"
  year?: string;
}

export interface Achievement {
  title: string;
  description: string;
  category: string;
  icon: string;
}

export const personalData = {
  name: "Vanitha Sivananthan",
  profileImage: "/portfolio_image.jpeg", // Add your picture to public/portfolio_image.jpeg
  cvUrl: "/CV_vanitha.pdf", // Add your CV file (e.g., PDF) to public/cv.pdf
  title: "BICT Undergraduate | Project Management Enthusiast | UI/UX Designer | Web Developer",
  typingTitles: [
    "BICT Undergraduate",
    "UI/UX Designer",
    "Web Developer",
    "Project Management Enthusiast",
  ],
  location: "Edaippiddy, Karainagar, Jaffna, Sri Lanka",
  email: "vanithasivananthan2002@gmail.com",
  linkedin: "https://www.linkedin.com/in/vanitha-sivananthan-97943a358/",
  github: "https://github.com/VanithaSivananthan2002",
  bio: "I am an Information and Communication Technology undergraduate at Rajarata University of Sri Lanka. I enjoy designing beautiful user experiences, developing modern web applications, and learning emerging technologies to solve real-world problems.",
  aboutHighlights: [
    "Passion for technology & research innovation",
    "User-centric UI/UX design wireframing & prototyping",
    "Modern web app development with React & PHP",
    "Agile project management & team leadership",
    "Analytical problem-solving & continuous learning",
  ],
  stats: [
    { label: "Projects Completed", value: "5+", number: 5 },
    { label: "Certificates Earned", value: "10+", number: 10 },
    { label: "Research Presentations", value: "1", number: 1 },
  ],
};

export const educationData: EducationItem[] = [
  {
    degree: "Bachelor of Information and Communication Technology (BICT)",
    institution: "Rajarata University of Sri Lanka",
    faculty: "Faculty of Technology",
    period: "2022 - Present",
    status: "Undergraduate",
    coursework: [
      "Software Engineering",
      "Database Systems",
      "Networking",
      "Web Development",
      "Cryptography",
      "Human Computer Interaction",
    ],
  },
];

export const skillCategoriesData: SkillCategory[] = [
  {
    category: "Programming",
    skills: [
      { name: "Python", level: 90 },
      { name: "JavaScript", level: 88 },
      { name: "HTML5 & CSS3", level: 95 },
      { name: "C Language", level: 80 },
      { name: "React", level: 85 },
      { name: "Flutter", level: 75 },
    ],
  },
  {
    category: "Database",
    skills: [
      { name: "MySQL", level: 88 },
      { name: "MongoDB", level: 80 },
    ],
  },
  {
    category: "Tools & Environment",
    skills: [
      { name: "Git", level: 85 },
      { name: "GitHub", level: 90 },
      { name: "VS Code", level: 95 },
      { name: "Figma", level: 92 },
      { name: "XAMPP", level: 85 },
      { name: "Google Colab", level: 88 },
    ],
  },
  {
    category: "Design",
    skills: [
      { name: "UI/UX Design", level: 92 },
      { name: "Wireframing", level: 90 },
      { name: "Interactive Prototyping", level: 88 },
      { name: "Design Systems", level: 85 },
    ],
  },
  {
    category: "Soft Skills",
    skills: [
      { name: "Communication", level: 92 },
      { name: "Leadership", level: 88 },
      { name: "Presentation", level: 90 },
      { name: "Teamwork", level: 95 },
      { name: "Critical Thinking", level: 88 },
      { name: "Problem Solving", level: 90 },
    ],
  },
];

export const projectsData: Project[] = [
  {
    id: "taskmeld",
    title: "TaskMeld – Assignment Management Web Application",
    category: "First-Year Group Project",
    description:
      "Web application to help university students manage assignments and deadlines with task prioritization, progress tracking, dark mode, and Supabase integration.",
    longDescription:
      "First-Year Group Project built to help university students organize assignments and meet deadlines effectively. Includes full task CRUD operations, prioritization, progress tracking, a responsive dashboard with dark mode and task filtering, and Supabase authentication and database management.",
    features: [
      "Developed a web application to help university students manage assignments and deadlines.",
      "Implemented task creation, updating, deletion, prioritization, and progress tracking.",
      "Designed a responsive UI with dashboard, dark mode, and task filtering.",
      "Integrated Supabase for authentication and database management.",
    ],
    technologies: ["React.js", "React Router", "Styled Components", "Supabase"],
    githubUrl: "https://github.com/VanithaSivananthan2002",
    image: "/projects/taskmeld.jpg",
  },
  {
    id: "byte-nest",
    title: "Byte Nest – Integrated Smart Home IoT System",
    category: "Second-Year Group Project",
    description:
      "Flutter mobile app and cloud-connected smart home IoT system using ESP8266 relays, ESP32-CAM surveillance, Firebase Auth, and AWS IoT Core MQTT.",
    longDescription:
      "Second-Year Group Project delivering an integrated smart home automation and surveillance system. Connects a Flutter mobile application to ESP8266 relay modules and ESP32-CAM video streams through Firebase Authentication and AWS IoT Core MQTT cloud messaging.",
    features: [
      "Developed a mobile application using Flutter to remotely control and monitor household appliances.",
      "Integrated ESP8266 with relay modules for smart appliance automation.",
      "Implemented Firebase Authentication for secure user access.",
      "Integrated AWS IoT Core and MQTT for communication between IoT devices and cloud services.",
      "Worked with ESP32-CAM for home surveillance and video streaming.",
    ],
    technologies: ["Flutter", "Dart", "AWS IoT Core", "Firebase", "ESP8266", "ESP32-CAM"],
    githubUrl: "https://github.com/VanithaSivananthan2002",
    image: "/projects/byte-nest.jpg",
  },
  {
    id: "parlour-ms",
    title: "Parlour Management System – Web Application",
    category: "Web Application",
    description:
      "PHP and MySQL web application for browsing parlour services and beauticians, booking customer appointments, and managing operations via an admin dashboard.",
    longDescription:
      "A full-featured web application built with HTML, CSS, PHP, and MySQL to manage parlour services, beauticians, and customer appointments. Includes user registration and login, service and beautician browsing pages, an appointment booking system, and an admin management dashboard.",
    features: [
      "Developed a web application to manage parlour services, beauticians, and customer appointments.",
      "Implemented user registration and login functionality.",
      "Designed service browsing and beautician information pages.",
      "Developed an appointment booking system for customers.",
      "Created an admin dashboard to manage services, beauticians, and appointments.",
    ],
    technologies: ["HTML", "CSS", "PHP", "MySQL"],
    githubUrl: "https://github.com/VanithaSivananthan2002",
    image: "/projects/parlour-ms.jpg",
  },
  {
    id: "cornai",
    title: "CornAI – Corn Disease Classification System",
    category: "Third-Year Group Project",
    description:
      "Full-stack MERN and Python CNN system to classify corn leaf diseases (Healthy, Common Rust, Gray Leaf Spot) with history dashboard and AI treatment advice.",
    longDescription:
      "Third-Year Group Project integrating React, Node.js, Express, MongoDB, and Python for automated corn leaf disease classification. Evaluated CNN and Random Forest models—selecting CNN for higher classification accuracy—to identify Healthy, Common Rust, and Gray Leaf Spot conditions with prediction history and AI-based treatment recommendations.",
    features: [
      "Developed a web-based system for corn leaf disease classification using machine learning.",
      "Evaluated CNN and Random Forest models and selected CNN due to its higher classification accuracy.",
      "Implemented image processing to identify Healthy, Common Rust, and Gray Leaf Spot conditions.",
      "Developed a dashboard to display prediction results and manage classification history.",
      "Provided disease information and AI-based treatment recommendations.",
      "Integrated React, Node.js, Express, MongoDB, and Python for full-stack functionality.",
    ],
    technologies: ["MERN Stack", "Python", "TensorFlow", "CNN", "Random Forest", "OpenCV", "MongoDB"],
    githubUrl: "https://github.com/VanithaSivananthan2002/CornAI",
    image: "/projects/cornai.jpg",
  },
];

export const researchData = {
  title: "Undergraduate Research Symposium Presenter",
  conference: "Undergraduate Research Symposium on Technology & Innovation",
  topic: "Machine Learning for Corn Disease Detection",
  description: "Presented research paper and live demonstration on early diagnosis of maize leaf pathologies using hybrid Convolutional Neural Networks and Random Forest classifiers.",
  keyFindings: [
    "Achieved over 94% accuracy on multi-class leaf disease recognition",
    "Optimized feature extraction for low-power mobile execution",
    "Recognized for impactful agricultural AI application",
  ],
  date: "2024",
  certificateUrl: "/Cert-Symposium.jpeg",
};

export const certificationsData: Certification[] = [
  {
    title: "Python for Beginners",
    issuer: "Professional Certification Board",
    badge: "Verified Certificate",
    skills: ["Python", "Algorithms", "Data Structures"],
    certificateUrl: "/cert-python.jpeg",
    year: "2023",
  },
  {
    title: "Python Beginner",
    issuer: "Professional Certification Board",
    badge: "Verified Certificate",
    skills: ["Python", "Basics", "Programming"],
    certificateUrl: "/Cert-Pythonbegin.jpeg",
    year: "2023",
  },
  {
    title: "Web Design for Beginners",
    issuer: "UI/UX & Web Institute",
    badge: "Verified Certificate",
    skills: ["HTML5", "CSS3", "Responsive Design", "Flexbox/Grid"],
    certificateUrl: "/cert-webdesign.jpeg",
    year: "2023",
  },
  {
    title: "Web Design Beginner",
    issuer: "UI/UX & Web Institute",
    badge: "Verified Certificate",
    skills: ["HTML", "CSS", "Web Basics"],
    certificateUrl: "/Cert-Webbegin.jpeg",
    year: "2023",
  },
  {
    title: "Project Management Foundations",
    issuer: "Project Management Institute Partner",
    badge: "Professional Badge",
    skills: ["Agile", "Scrum", "Resource Allocation", "Team Leadership"],
    certificateUrl: "/cert-projectmanagement.png",
    year: "2023",
  },
  {
    title: "Introduction to JavaScript",
    issuer: "Web Developer Guild",
    badge: "Verified Certificate",
    skills: ["ES6+", "DOM Manipulation", "Async JS", "Fetch API"],
    certificateUrl: "/cert-javascript.jpeg",
    year: "2023",
  },
  {
    title: "Introduction to C Programming",
    issuer: "Computer Science Center",
    badge: "Verified Certificate",
    skills: ["Pointers", "Memory Management", "File I/O"],
    certificateUrl: "/cert-cprogramming.jpeg",
    year: "2022",
  },
  {
    title: "Introduction to C#",
    issuer: "Programming Academy",
    badge: "Verified Certificate",
    skills: ["C#", ".NET", "Object-Oriented Programming"],
    certificateUrl: "/Cert-Csharp.jpeg",
    year: "2023",
  },
  {
    title: "SQL & Database Fundamentals",
    issuer: "Database Institute",
    badge: "Verified Certificate",
    skills: ["SQL", "Database Design", "Queries"],
    certificateUrl: "/Cert-SQL.jpeg",
    year: "2023",
  },
  {
    title: "UI/UX Workshop",
    issuer: "Design Studio Academy",
    badge: "Specialization Badge",
    skills: ["Figma", "User Journey", "Wireframing", "Usability Testing"],
    certificateUrl: "/cert-uiux.png",
    year: "2024",
  },
];

export const achievementsData: Achievement[] = [
  {
    title: "Research Presenter",
    description: "Selected to present machine learning agricultural paper at Undergraduate Symposium.",
    category: "Academic Research",
    icon: "Award",
  },
  {
    title: "8+ Professional Certifications",
    description: "Completed industry-grade certifications across Web Development, Python, and Project Management.",
    category: "Upskilling",
    icon: "BookOpen",
  },
  {
    title: "Developed AI & IoT Systems",
    description: "Successfully engineered CornAI Disease Classification System & Byte Nest Smart Home IoT Solution.",
    category: "Engineering",
    icon: "Cpu",
  },
  {
    title: "UI/UX Design Projects",
    description: "Designed prototype interfaces for web and mobile systems in Figma.",
    category: "Design",
    icon: "Figma",
  },
];
