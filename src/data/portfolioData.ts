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
  linkedin: "https://linkedin.com/in/vanitha-sivananthan",
  github: "https://github.com/vanithasivananthan",
  bio: "I am an Information and Communication Technology undergraduate at Rajarata University of Sri Lanka. I enjoy designing beautiful user experiences, developing modern web applications, and learning emerging technologies to solve real-world problems.",
  aboutHighlights: [
    "Passion for technology & research innovation",
    "User-centric UI/UX design wireframing & prototyping",
    "Modern web app development with React & PHP",
    "Agile project management & team leadership",
    "Analytical problem-solving & continuous learning",
  ],
  stats: [
    { label: "Projects Completed", value: "10+", number: 10 },
    { label: "Certificates Earned", value: "8+", number: 8 },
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
    id: "corn-disease-ml",
    title: "Corn Disease Detection Using Machine Learning",
    category: "AI / Machine Learning",
    description: "Developed a machine learning model using CNN and Random Forest to detect corn leaf diseases with high accuracy.",
    longDescription: "An end-to-end intelligent computer vision solution aimed at aiding agricultural precision. Built using Convolutional Neural Networks (CNN) and Random Forest classifiers to detect and classify leaf spot, rust, and blight in corn plants, providing automated diagnostic reports for farmers.",
    features: [
      "Image processing pipeline using OpenCV",
      "CNN deep learning architecture for image feature extraction",
      "Random Forest ensemble classification algorithm",
      "High accuracy disease diagnosis report generation",
      "Google Colab cloud model training pipeline",
    ],
    technologies: ["Python", "TensorFlow", "OpenCV", "Scikit-learn", "Google Colab"],
    liveUrl: "https://demo.corn-disease-ai.example.com",
    githubUrl: "https://github.com/vanithasivananthan/corn-disease-detection",
    image: "/projects/corn-disease.jpg",
  },
  {
    id: "homeya-iot",
    title: "Homeya Smart Home IoT System",
    category: "IoT & Mobile",
    description: "Smart Home IoT system featuring automated switches, motion sensors, camera monitoring, Flutter mobile app, and AWS IoT integration.",
    longDescription: "A comprehensive IoT home automation solution connecting ESP32 microcontrollers with AWS IoT core and Firebase. Users can control smart switches, monitor live motion sensors, and view real-time security camera feeds directly from an intuitive Flutter mobile application.",
    features: [
      "Smart Switch automation & scheduling",
      "Real-time Motion Detection alerting",
      "Live Camera Stream Monitoring",
      "Cross-platform Flutter Mobile Application",
      "AWS IoT Core MQTT payload integration & Firebase Realtime DB",
    ],
    technologies: ["Flutter", "ESP32", "AWS IoT", "Firebase", "C++"],
    liveUrl: "https://demo.homeya-iot.example.com",
    githubUrl: "https://github.com/vanithasivananthan/homeya-smart-home-iot",
    image: "/projects/homeya-iot.jpg",
  },
  {
    id: "beauty-parlour-ms",
    title: "Beauty Parlour Management System",
    category: "Web Application",
    description: "Comprehensive management web portal with customer records, appointment scheduling, service management, and full CRUD operations.",
    longDescription: "A full-stack web application tailored for beauty parlours and salon businesses. Features seamless online appointment booking, customer service histories, automated invoice calculations, and interactive admin dashboards.",
    features: [
      "Customer Profile & History Management",
      "Interactive Appointment Booking & Slot Scheduling",
      "Service & Pricing Management CRUD",
      "Billing & Payment Invoice Generator",
      "Responsive Bootstrap UI for Mobile & Desktop",
    ],
    technologies: ["PHP", "MySQL", "Bootstrap", "JavaScript", "HTML5/CSS3"],
    liveUrl: "https://demo.beauty-parlour.example.com",
    githubUrl: "https://github.com/vanithasivananthan/beauty-parlour-management",
    image: "/projects/beauty-parlour.jpg",
  },
  {
    id: "farmers-ms",
    title: "Farmers Management System",
    category: "Web Application",
    description: "Database-driven agricultural portal enabling crop inventory management, farmer registry, supply chain updates, and resource allocation.",
    longDescription: "A web platform designed to streamline agricultural information management. It enables local agricultural officers and farmers to manage crop yields, schedule resource distributions, and keep track of subsidy applications.",
    features: [
      "Farmer Registration & Verification Portal",
      "Crop Yield & Harvesting Tracker",
      "Resource & Fertilizer Supply Distribution",
      "Full Database CRUD Operations & Exportable Reports",
    ],
    technologies: ["PHP", "MySQL", "Bootstrap", "JavaScript"],
    liveUrl: "https://demo.farmers-ms.example.com",
    githubUrl: "https://github.com/vanithasivananthan/farmers-management-system",
    image: "/projects/farmers-ms.jpg",
  },
  {
    id: "student-ms",
    title: "Student Task Management System",
    category: "Web Application",
    description: "A full-featured student task management portal enabling task assignment, progress tracking, deadline management, and academic performance monitoring.",
    longDescription: "A comprehensive web-based Student Task Management System designed to help students and educators organize academic workloads efficiently. The platform allows teachers to assign tasks, set deadlines, and monitor individual student progress, while students can track their pending tasks, submit work, and view performance analytics — all through an intuitive and responsive interface.",
    features: [
      "Student & Teacher Role-Based Authentication",
      "Task Assignment with Deadline & Priority Management",
      "Real-Time Task Progress & Status Tracking",
      "Submission Portal with File Upload Support",
      "Performance Dashboard & Academic Analytics",
      "Notification System for Upcoming Deadlines",
    ],
    technologies: ["PHP", "MySQL", "Bootstrap", "JavaScript", "HTML5/CSS3"],
    githubUrl: "https://github.com/vanithasivananthan/student-task-management",
    image: "/projects/student-ms.jpg",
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
  certificateUrl: "/certificates/research-presentation.jpg",
};

export const certificationsData: Certification[] = [
  {
    title: "Python for Beginners",
    issuer: "Professional Certification Board",
    badge: "Verified Certificate",
    skills: ["Python", "Algorithms", "Data Structures"],
  },
  {
    title: "Web Design for Beginners",
    issuer: "UI/UX & Web Institute",
    badge: "Verified Certificate",
    skills: ["HTML5", "CSS3", "Responsive Design", "Flexbox/Grid"],
  },
  {
    title: "Project Management Foundations",
    issuer: "Project Management Institute Partner",
    badge: "Professional Badge",
    skills: ["Agile", "Scrum", "Resource Allocation", "Team Leadership"],
  },
  {
    title: "Coding Foundations",
    issuer: "Tech Academy",
    badge: "Foundational Certificate",
    skills: ["Logic Building", "Problem Solving", "Git Basics"],
  },
  {
    title: "Introduction to JavaScript",
    issuer: "Web Developer Guild",
    badge: "Verified Certificate",
    skills: ["ES6+", "DOM Manipulation", "Async JS", "Fetch API"],
  },
  {
    title: "Introduction to C Programming",
    issuer: "Computer Science Center",
    badge: "Verified Certificate",
    skills: ["Pointers", "Memory Management", "File I/O"],
  },
  {
    title: "UI/UX Workshop",
    issuer: "Design Studio Academy",
    badge: "Specialization Badge",
    skills: ["Figma", "User Journey", "Wireframing", "Usability Testing"],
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
    description: "Successfully engineered Corn ML Disease Detector & Homeya Smart Home IoT Solution.",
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
