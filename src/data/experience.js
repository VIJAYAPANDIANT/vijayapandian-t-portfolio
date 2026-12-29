/**
 * Professional experiences and internships data
 * Loaded directly from Vijayapandian's verified LinkedIn background
 */
export const experienceCategories = [
  { id: "all", label: "All Roles" },
  { id: "ai", label: "AI & GenAI" },
  { id: "data", label: "SQL & Databases" },
  { id: "fullstack", label: "Software & Cloud" }
];

export const experienceData = [
  {
    id: "shadowfox-fullstack",
    company: "ShadowFox",
    role: "Full Stack Developer Intern",
    category: "fullstack",
    duration: "Nov 2026 · 1 mo",
    badge: "Internship",
    location: "Chennai, Tamil Nadu, India · Remote",
    githubUrl: "https://github.com/VIJAYAPANDIANT/sakthi-dental-clinic",
    certificate: {
      image: "/assets/certificates/shadowfox_fullstack_internship.jpg",
      issuer: "ShadowFox",
      issueDate: "Nov 2026"
    },
    featuredProjects: [
      {
        name: "Sakthi Dental Clinic — Specialized Dental Care Web App",
        repoUrl: "https://github.com/VIJAYAPANDIANT/sakthi-dental-clinic",
        githubUrl: "https://github.com/VIJAYAPANDIANT/sakthi-dental-clinic",
        liveUrl: "https://sakthi-dental-clinic-dusky.vercel.app/",
        description: "Specialized multi-page dental care web application for Sakthi Dental Clinic in Hosur, Tamil Nadu. Built with React 19, React Router v7, Tailwind CSS v4, Vite, and Framer Motion featuring 15 categorized treatments, specialist profiles, interactive FAQ, Google Maps locator, and validated patient inquiry forms."
      }
    ],
    description:
      "Developed responsive web applications through structured Full Stack Development assignments at Beginner and Intermediate levels (1 November – 30 November 2026). Built a personal portfolio website with a validated contact form and engineered a multi-page website for Sakthi Dental Clinic based on a client brief using React 19, Tailwind CSS v4, Vite, Framer Motion, JavaScript, HTML, and CSS. Implemented reusable components, responsive layouts, form validation, and interactive user interfaces while gaining practical experience in frontend development, debugging, project development, and Git/GitHub workflows.",
    responsibilities: [
      "Developed the specialized multi-page Sakthi Dental Clinic web application in Hosur, Tamil Nadu based on a client brief using React 19, Tailwind CSS v4, Vite, and Framer Motion.",
      "Implemented 15 categorized dental treatment workflows, clinical specialist profiles, an interactive FAQ accordion, Google Maps clinic integration, and validated patient inquiry forms.",
      "Completed structured Beginner and Intermediate Full Stack Development assignments, including a responsive personal portfolio website with client-side contact form validation.",
      "Built reusable, accessible UI components with semantic HTML5, responsive CSS layouts, cross-device debugging, and disciplined Git/GitHub version control workflows."
    ],
    technologies: ["React 19", "JavaScript", "Tailwind CSS v4", "Vite", "Framer Motion", "HTML5 & CSS3", "Form Validation", "Responsive Design", "Debugging", "Git & GitHub"]
  },
  {
    id: "career-solutions",
    company: "Career Solutions",
    role: "Full Stack Developer Intern",
    category: "fullstack",
    duration: "Sep 2026 – Oct 2026 · 2 mos",
    badge: "Internship",
    location: "Chennai, Tamil Nadu, India · Offline",
    githubUrl: "https://github.com/VIJAYAPANDIANT/rescue-link-offline-emergency-sos",
    certificate: {
      image: "/assets/certificates/career_solutions_fullstack_internship.jpg",
      issuer: "Career Solutions",
      issueDate: "Oct 2026"
    },
    featuredProjects: [
      {
        name: "rescue-link-offline-emergency-sos",
        repoUrl: "https://github.com/VIJAYAPANDIANT/rescue-link-offline-emergency-sos",
        githubUrl: "https://github.com/VIJAYAPANDIANT/rescue-link-offline-emergency-sos",
        description: "RescueLink — Decentralized, disaster-resilient offline Bluetooth Low Energy (BLE) emergency distress SOS and epidemic mesh relay system. Engineered with React Native, Expo, SQLite (WAL mode), Node.js, Express, and React 18 / Vite 6 Web Admin command operations."
      },
      {
        name: "fsd-intern-task-and-project",
        repoUrl: "https://github.com/VIJAYAPANDIANT/fsd-intern-task-and-project",
        githubUrl: "https://github.com/VIJAYAPANDIANT/fsd-intern-task-and-project",
        description: "Official repository for Full Stack Developer Internship at Career Solutions. Features production-ready web applications: Smart Digital Museum (React 18 cultural heritage SPA) and Smart Medicine Reminder & Health Tracker (Full-stack React, Express, JWT, and atomic JSON persistence)."
      }
    ],
    description:
      "Worked as a Full Stack Developer Intern at Career Solutions (Offline, Chennai). Engineered production-ready, decoupled full-stack web applications, decentralized offline emergency communications, and robust REST APIs with strict data isolation, zero-database JSON atomic storage engines, and cloud deployments on Vercel.",
    responsibilities: [
      "Engineered decoupled full-stack web applications following production standards with independent React 18 SPAs and Express REST APIs.",
      "Architected RescueLink, a decentralized offline BLE emergency SOS distress signaling system with durable SQLite Write-Ahead Logging (WAL) and epidemic mesh forwarding.",
      "Implemented a 5-stage mesh admission control pipeline featuring 32-bit FNV-1a checksums, 24-hour TTL expiration, loop prevention, and hop limit bounding.",
      "Architected and deployed the Smart Digital Museum web app with React 18, Vite, Tailwind CSS, 360° virtual tours, and LocalStorage state synchronization.",
      "Developed MediTrack, an enterprise healthcare adherence platform with automated dose scheduling, real-time compliance rate formulas, and multi-criteria intake logs.",
      "Engineered a resilient zero-database JSON persistence engine with atomic temp-file swaps, promise-based write queues, and serverless runtime safety."
    ],
    technologies: ["React 18", "React Native", "Expo", "SQLite (WAL)", "BLE Mesh", "Vite", "Tailwind CSS", "Node.js", "Express.js", "REST APIs", "JWT Auth", "bcryptjs", "Atomic JSON Engine", "Postman", "Git", "Vercel"]
  },
  {
    id: "bharatcares-ibm",
    company: "BharatCares® × IBM SkillsBuild",
    role: "Gen AI & Cloud Computing Intern",
    category: "ai",
    duration: "Jun 2026 – Jul 2026 · 2 mos",
    badge: "Internship",
    location: "Chennai, Tamil Nadu, India · Remote",
    githubUrl: "https://github.com/VIJAYAPANDIANT/smart-resume-builder",
    certificate: {
      image: "/assets/certificates/bharatcares_ibm_genai_cloud_internship.png",
      pdf: "/assets/certificates/bharatcares_ibm_genai_cloud_internship.pdf",
      issuer: "BharatCares & IBM SkillsBuild (AICTE)",
      issueDate: "Jul 2026",
      credentialId: "BHIBMAC11277"
    },
    description:
      "Completed a 6-week Gen AI & Cloud Computing internship through IBM SkillsBuild, in collaboration with BharatCares and in association with AICTE (All India Council for Technical Education). Gained hands-on training in generative AI concepts and cloud computing fundamentals. Developed an AI-powered Resume Builder with a live preview, Google Gemini ATS scoring, PDF export, and cloud deployment on Vercel.",
    responsibilities: [
      "Developed an AI-powered Resume Builder featuring real-time live preview editing, Google Gemini ATS scoring, PDF export, and cloud deployment on Vercel.",
      "Mastered generative AI foundations, prompt engineering architectures, and large language model capabilities via IBM SkillsBuild.",
      "Explored core cloud computing models (IaaS, PaaS, SaaS) and virtualized infrastructure environments.",
      "Participated in specialized technical sessions organized in collaboration with BharatCares and AICTE.",
      "Delivered real-world problem-solving modules demonstrating automated AI pipelines and cloud resource deployment."
    ],
    technologies: ["Generative AI", "Cloud Computing", "Google Gemini API", "React", "Node.js", "Express", "Vercel", "IBM SkillsBuild", "AICTE"],
    featuredProjects: [
      {
        name: "Smart Resume Builder with AI ATS Checker",
        description: "Full-stack AI-powered Resume Builder & ATS Checker with live preview, Gemini 2.5 Flash ATS scoring, PDF export, and Vercel cloud deployment.",
        repoUrl: "https://github.com/VIJAYAPANDIANT/smart-resume-builder",
        githubUrl: "https://github.com/VIJAYAPANDIANT/smart-resume-builder",
        liveUrl: "https://smart-resume-builder-a1ej.vercel.app/"
      }
    ]
  },
  {
    id: "elevate-labs",
    company: "Elevate Labs",
    role: "SQL Developer Intern",
    category: "data",
    duration: "Jan 2026 – Apr 2026 · 4 mos",
    badge: "Internship",
    location: "Chennai, Tamil Nadu, India · Remote",
    githubUrl: "https://github.com/VIJAYAPANDIANT/sql-internship-portfolio",
    certificate: {
      image: "/assets/certificates/elevate_labs_sql_internship.png",
      pdf: "/assets/certificates/elevate_labs_sql_internship.pdf",
      issuer: "Elevate Labs",
      issueDate: "Apr 2026"
    },
    repoName: "sql-internship-portfolio",
    repoDescription: "Interactive Database Engineering & SQL Internship Portfolio showcasing 20 database system projects with syntax-highlighted SQL script explorer and terminal query simulator.",
    featuredProjects: [
      {
        name: "sql-internship-portfolio",
        repoUrl: "https://github.com/VIJAYAPANDIANT/sql-internship-portfolio",
        description: "Interactive Database Engineering & SQL Internship Portfolio showcasing 20 database system projects with syntax-highlighted SQL script explorer and terminal query simulator."
      }
    ],
    description:
      "Built 4 database-driven projects — an Airline Reservation System, COVID-19 Data Analytics, Hospital Management Database, and Online Retail Sales Database Design — completing 16 tasks using joins, subqueries, and aggregate functions. Applied query optimization techniques to improve performance across all four schemas.",
    responsibilities: [
      "Engineered 4 production-grade database systems: Airline Reservation, COVID-19 Analytics, Hospital Management, and Online Retail Sales.",
      "Completed 16 complex database tasks utilizing advanced multi-table joins, nested subqueries, and analytical aggregations.",
      "Profiled database execution plans and optimized indices, significantly improving query performance across all four schemas.",
      "Designed normalized relational schemas (3NF) ensuring transactional consistency, foreign key constraints, and high data integrity.",
      "Authored and published the interactive SQL Internship Portfolio showcasing 20 database projects with live markdown docs and SQL simulator."
    ],
    technologies: ["SQL", "DBMS", "MySQL", "Database Design", "Query Optimization", "Schema Normalization"]
  },
  {
    id: "1m1b-green",
    company: "1M1B (1 Million for 1 Billion)",
    role: "1M1B Green Intern",
    category: "ai",
    duration: "Feb 2026 – Mar 2026 · 2 mos",
    badge: "Internship",
    location: "Chennai, Tamil Nadu, India · Hybrid",
    githubUrl: "https://github.com/VIJAYAPANDIANT/smart-waste-mapping-platform",
    certificate: {
      image: "/assets/certificates/1m1b_green_internship.png",
      pdf: "/assets/certificates/1m1b_green_internship.pdf",
      issuer: "1M1B Green Skills Academy (AICTE & Salesforce)",
      issueDate: "Mar 2026"
    },
    featuredProjects: [
      {
        name: "Smart Waste Mapping Platform",
        repoUrl: "https://github.com/VIJAYAPANDIANT/smart-waste-mapping-platform",
        liveUrl: "https://smart-waste-mapping.vercel.app/",
        description: "AI-Powered geospatial waste mapping platform integrating MERN stack with a Python Flask microservice and Random Forest risk prediction."
      }
    ],
    description:
      "Completed a Green Internship with 1M1B (1 Million for 1 Billion). Designed and built an AI-Powered Smart Waste Mapping Platform (MERN stack + Python Flask AI microservice) to track waste hotspots and optimize cleanup routes using real-time geospatial data.",
    responsibilities: [
      "Architected an AI-Powered Smart Waste Mapping Platform integrating a MERN stack web app with a Python Flask AI microservice.",
      "Implemented interactive geospatial mapping with Leaflet and GeoJSON to track waste collection hotspots in real time.",
      "Trained a Random Forest risk model to predict waste overflow density and optimize municipal collection routes.",
      "Presented project outcomes in alignment with the United Nations Sustainable Development Goals (SDGs)."
    ],
    technologies: ["Artificial Intelligence (AI)", "Data Analysis", "MERN Stack", "Python Flask", "Geospatial GIS", "Leaflet"]
  },
  {
    id: "1m1b-sustainability",
    company: "1M1B (1 Million for 1 Billion)",
    role: "AI for Sustainability Virtual Intern",
    category: "ai",
    duration: "Dec 2025 – Jan 2026 · 2 mos",
    badge: "Internship",
    location: "Chennai, Tamil Nadu, India · Remote",
    githubUrl: "https://github.com/VIJAYAPANDIANT/ecowise-pro",
    certificate: {
      image: "/assets/certificates/ibm_1m1b_ai_sustainability_internship.png",
      pdf: "/assets/certificates/ibm_1m1b_ai_sustainability_internship.pdf",
      issuer: "1M1B, AICTE & IBM SkillsBuild",
      issueDate: "Feb 2026",
      credentialId: "INTERNSHIP_17630914316916a3e755254"
    },
    featuredProjects: [
      {
        name: "EcoWise Pro++ — Explainable AI Sustainability System",
        repoUrl: "https://github.com/VIJAYAPANDIANT/ecowise-pro",
        liveUrl: "https://ecowise-pro.vercel.app/",
        description: "Explainable AI decision support and sustainability intelligence system providing transparent rule-based reasoning, waste toxicity calibration, and quantifiable CO2 impact reduction."
      }
    ],
    description:
      "Completed an AI for Sustainability Virtual Internship with 1M1B (1 Million for 1 Billion). Built EcoWise Pro, an AI-powered sustainability tool addressing real-world environmental challenges, applying AI concepts to design technology-driven solutions with measurable social impact.",
    responsibilities: [
      "Engineered EcoWise Pro, an AI-powered sustainability tool addressing real-world environmental challenges.",
      "Applied artificial intelligence concepts to design technology-driven solutions with measurable social and ecological impact.",
      "Synthesized environmental data into actionable intelligence dashboards for community sustainability tracking.",
      "Demonstrated end-to-end prototyping and presented technical architecture to program evaluators."
    ],
    technologies: ["Artificial Intelligence (AI)", "Python", "Sustainability Tech", "Data Analytics", "Web Solutions"]
  },
  {
    id: "codec-java",
    company: "Codec Technologies India",
    role: "Java Developer Intern",
    category: "fullstack",
    duration: "Jan 2026 – Feb 2026 · 2 mos",
    badge: "Internship",
    location: "Chennai, Tamil Nadu, India · Remote",
    githubUrl: "https://github.com/VIJAYAPANDIANT/student-management-system-java",
    certificate: {
      image: "/assets/certificates/codec_java_internship.png",
      pdf: "/assets/certificates/codec_java_internship.pdf",
      issuer: "Codec Technologies Pvt. Ltd. (AICTE & ICAC)",
      issueDate: "Feb 2026",
      credentialId: "CORPORATE6759d549ce59e1733940555"
    },
    featuredProjects: [
      {
        name: "Student Management System — Java CRUD Suite",
        repoUrl: "https://github.com/VIJAYAPANDIANT/student-management-system-java",
        description: "Console-based CRUD application implementing core OOP principles, modular model-controller architecture, and dynamic persistence via the Java Collections Framework (ArrayList)."
      },
      {
        name: "Expense Tracker — Java CLI Application",
        repoUrl: "https://github.com/VIJAYAPANDIANT/expense-tracker-java",
        description: "Menu-driven CLI application designed to log daily expenses, categorize transactions, and calculate real-time expenditure summaries utilizing Java Collections."
      }
    ],
    description:
      "Delivered backend application development for the Java Developer track using core Java, Object-Oriented Programming (OOP) principles, and the Java Collections Framework as part of an intensive double-track internship.",
    responsibilities: [
      "Built a robust Student Management System implementing OOP principles, encapsulation, and modular class hierarchies.",
      "Developed an Expense Tracker application utilizing the Java Collections Framework (ArrayList, HashMap, LinkedList) for structured persistence.",
      "Implemented comprehensive input validation, custom exception handling, and clean console-driven user navigation.",
      "Strengthened core computer science foundations, algorithm efficiency, and object-oriented software design."
    ],
    technologies: ["Java", "OOP", "Java Collections Framework", "Data Structures", "Backend Development"]
  },
  {
    id: "codec-uiux",
    company: "Codec Technologies India",
    role: "UI/UX & Frontend Developer Intern",
    category: "fullstack",
    duration: "Jan 2026 – Feb 2026 · 2 mos",
    badge: "Internship",
    location: "Chennai, Tamil Nadu, India · Remote",
    githubUrl: "https://github.com/VIJAYAPANDIANT/food-delivery-system",
    certificate: {
      image: "/assets/certificates/codec_uiux_internship.png",
      pdf: "/assets/certificates/codec_uiux_internship.pdf",
      issuer: "Codec Technologies Pvt. Ltd. (AICTE & ICAC)",
      issueDate: "Feb 2026",
      credentialId: "CORPORATE6759d549ce59e1733940555"
    },
    featuredProjects: [
      {
        name: "QuickEats — Food Delivery Dashboard",
        repoUrl: "https://github.com/VIJAYAPANDIANT/food-delivery-system",
        description: "Responsive food delivery interface featuring dynamic restaurant listing, modal dining spot management, predictive form entry, and glassmorphic UI design."
      },
      {
        name: "FinDash — Personal Finance Dashboard",
        repoUrl: "https://github.com/VIJAYAPANDIANT/personal-finance-app",
        description: "Glassmorphic personal finance dashboard with interactive Chart.js weekly analytics, dual-mode digital card wallet, and real-time transaction tracking."
      }
    ],
    description:
      "Designed and developed interactive web interfaces for the UI/UX & Frontend Developer track featuring modern, responsive UI/UX design with vanilla JavaScript, HTML, and CSS as part of an intensive double-track internship.",
    responsibilities: [
      "Designed and developed a modern glassmorphic Personal Finance Dashboard with interactive Chart.js analytics.",
      "Built QuickEats, a Food Delivery System featuring dynamic restaurant listings, intuitive catalog navigation, and cart management.",
      "Crafted responsive UI/UX layouts utilizing modern CSS3 flexbox/grid, smooth hover states, and dark aesthetic design tokens.",
      "Conducted user experience (UX) flow analysis to eliminate UI friction and improve user interaction fidelity."
    ],
    technologies: ["User Experience (UX)", "UI Design", "JavaScript", "Chart.js", "HTML5 & CSS3"]
  },
  {
    id: "cognifyz-java",
    company: "Cognifyz Technologies",
    role: "Java Development Intern",
    category: "fullstack",
    duration: "Aug 2025 – Sep 2025 · 2 mos",
    badge: "Internship",
    location: "Chennai, Tamil Nadu, India · Remote",
    githubUrl: "https://github.com/VIJAYAPANDIANT/cognifyz",
    certificate: {
      image: "/assets/certificates/cognifyz_java_internship.png",
      pdf: "/assets/certificates/cognifyz_java_internship.pdf",
      issuer: "Cognifyz Technologies",
      issueDate: "Sep 2025",
      credentialId: "CTI/A1/C208788"
    },
    featuredProjects: [
      {
        name: "Cognifyz Java Development Internship Suite",
        repoUrl: "https://github.com/VIJAYAPANDIANT/cognifyz",
        githubUrl: "https://github.com/VIJAYAPANDIANT/cognifyz",
        description: "Core Java engineering suite comprising 7 modular applications: Temperature Converter, Palindrome Checker, Student Grade Calculator, Random Password Generator, Regex Password Strength Checker, Caesar Cipher File Encryption/Decryption, and Multithreaded Client-Server Socket Chat Application."
      }
    ],
    description:
      "Completed practical Java development assignments at Cognifyz Technologies, focusing on core Java concepts and application development. Developed console-based applications including a Temperature Converter, Palindrome Checker, Student Grade Calculator, Password Generator, and Password Strength Checker. Implemented file encryption and decryption using Caesar Cipher and built a Client-Server Chat Application using Java Sockets and Multithreading. Gained hands-on experience in OOP, arrays, string manipulation, regular expressions, file handling, networking, and problem-solving.",
    responsibilities: [
      "Developed modular console applications in Java covering mathematical formulas, string manipulation, and random generation (Temperature Converter, Palindrome Checker, Student Grade Calculator, Password Generator).",
      "Implemented Level 2 security tools including regex-based Password Strength Checker and a Caesar Cipher (shift 3) File Encryption/Decryption system with BufferedReader/BufferedWriter.",
      "Architected a real-time console Client-Server Chat Application using Java Sockets (ServerSocket, Socket) and multi-threading for concurrent stream handling.",
      "Strengthened hands-on software engineering capabilities in Object-Oriented Programming (OOP), file I/O streams, network socket communication, and algorithmic problem-solving."
    ],
    technologies: ["Java", "OOP", "Networking (Sockets)", "Multithreading", "File I/O", "Regular Expressions", "Caesar Cipher Encryption"]
  },
  {
    id: "zero2site",
    company: "Zero2site",
    role: "Cloud Development Intern",
    category: "fullstack",
    duration: "May 2025 – Jun 2025 · 2 mos",
    badge: "Internship",
    location: "Chennai, Tamil Nadu, India · Remote",
    githubUrl: "https://github.com/VIJAYAPANDIANT/event-poll",
    certificate: {
      image: "/assets/certificates/zero2site_internship.jpg",
      issuer: "Zero2site",
      issueDate: "Jun 2025",
      credentialId: "Z2S-CLOUD-2025"
    },
    featuredProjects: [
      {
        name: "VoteSync (Event Poll)",
        repoUrl: "https://github.com/VIJAYAPANDIANT/event-poll",
        liveUrl: "https://eventpoll-client-a2bl.vercel.app",
        description: "Real-time cloud event polling platform with live voting, dynamic chart visualizers, and scalable cloud state synchronization."
      },
      {
        name: "Task Master",
        repoUrl: "https://github.com/VIJAYAPANDIANT/task-master",
        liveUrl: "https://task-master-chi-three.vercel.app/",
        description: "Cosmic glassmorphic productivity application featuring real-time task workflows, board sync, and live activity tracking."
      }
    ],
    description:
      "Built cloud-based web applications (Event Poll, Task Management modules) using JavaScript and Firebase for the Cloud Development track, gaining hands-on experience with real-time cloud services and deployment.",
    responsibilities: [
      "Built cloud-based web applications including interactive Event Poll and real-time Task Management modules.",
      "Leveraged JavaScript and Google Firebase for real-time data synchronization, cloud database persistence, and user sessions.",
      "Gained hands-on experience with cloud deployment, asset hosting, and live state synchronization across distributed clients.",
      "Collaborated on feature rollouts and tested application responsiveness across varied device viewports."
    ],
    technologies: ["JavaScript", "Cloud Development", "Firebase", "Realtime Database", "Cloud Deployment"]
  }
];

export const volunteeringData = [
  {
    id: "campuscrew-ambassador",
    role: "Campus Ambassador",
    organization: "CampusCrew",
    cause: "Education",
    duration: "Dec 2026 – Present · 1 mo",
    location: "SRM Easwari Engineering College, Chennai",
    badge: "Volunteering",
    description:
      "Selected as a CampusCrew Ambassador representing SRM Easwari Engineering College, Chennai. Actively promoting student engagement, sharing opportunities, building connections, and contributing to the CampusCrew student community while developing leadership, communication, and networking skills.",
    highlights: [
      "Student Engagement",
      "Community Building",
      "Leadership",
      "Communication",
      "Networking"
    ]
  }
];
