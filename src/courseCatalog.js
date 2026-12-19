// js/courseCatalog.js — Expanded Curated Course & Multi-Platform Resource Huddle

export const BRANCHES = [
  { id: "cse", label: "Computer Science (CSE)", icon: "💻" },
  { id: "it", label: "Information Technology (IT)", icon: "🌐" },
  { id: "aids", label: "AI & Data Science", icon: "🤖" },
  { id: "ece", label: "Electronics & Comm. (ECE)", icon: "📡" },
  { id: "eee", label: "Electrical (EEE)", icon: "⚡" },
  { id: "mech", label: "Mechanical Engineering", icon: "⚙️" },
  { id: "civil", label: "Civil Engineering", icon: "🏗️" },
  { id: "biz", label: "BBA / MBA / Finance", icon: "📊" }
];

export const YEARS = [
  { id: "year1", label: "1st Year Student", badge: "Foundations" },
  { id: "year2", label: "2nd Year Student", badge: "Core Skills" },
  { id: "year3", label: "3rd Year Student", badge: "Internships & Projects" },
  { id: "year4", label: "4th Year (Final Year)", badge: "Placement Ready" },
  { id: "fresher", label: "Newly Graduated / Fresher", badge: "Job & Career Launch" }
];

export const COURSES = [
  {
    id: "c-programming",
    title: "C Programming Language Mastery",
    branches: ["cse", "it", "aids", "ece", "eee", "mech"],
    years: ["year1", "year2"],
    level: "Beginner",
    duration: "6–8 Weeks",
    summary: "Learn C from scratch: syntax, control flow, arrays, pointers, dynamic memory allocation, structures, and file handling.",
    resources: [
      {
        platform: "YouTube",
        title: "C Programming Tutorial for Beginners (Full Course)",
        provider: "freeCodeCamp / Jenny's Lectures",
        cost: "Free",
        url: "https://www.youtube.com/results?search_query=c+programming+full+course+pointers+file+handling"
      },
      {
        platform: "edX",
        title: "CS50's Introduction to Computer Science (C Track)",
        provider: "Harvard University",
        cost: "Free Audit",
        url: "https://cs50.harvard.edu/x/"
      },
      {
        platform: "NPTEL",
        title: "Problem Solving Through Programming in C",
        provider: "IIT Kharagpur",
        cost: "Free",
        url: "https://nptel.ac.in/"
      },
      {
        platform: "Coursera",
        title: "C for Everyone: Programming Fundamentals",
        provider: "UC Santa Cruz",
        cost: "Free Audit",
        url: "https://www.coursera.org/learn/c-for-everyone"
      }
    ]
  },
  {
    id: "data-structures",
    title: "Data Structures & Algorithms (DSA)",
    branches: ["cse", "it", "aids", "ece"],
    years: ["year1", "year2", "year3", "year4", "fresher"],
    level: "Beginner → Advanced",
    duration: "12–16 Weeks",
    summary: "Master linked lists, stacks, queues, trees, heaps, graphs, recursion, dynamic programming, and technical interview patterns.",
    resources: [
      {
        platform: "YouTube",
        title: "Striver's A2Z DSA Course & Sheet",
        provider: "takeUforward",
        cost: "Free",
        url: "https://www.youtube.com/results?search_query=striver+a2z+dsa+course"
      },
      {
        platform: "YouTube",
        title: "Data Structures Full Course Using C and C++",
        provider: "Abdul Bari / Jenny's Lectures",
        cost: "Free",
        url: "https://www.youtube.com/results?search_query=abdul+bari+data+structures+algorithms"
      },
      {
        platform: "Coursera",
        title: "Algorithms, Part I & II",
        provider: "Princeton University",
        cost: "Free Audit",
        url: "https://www.coursera.org/learn/algorithms-part1"
      },
      {
        platform: "NPTEL",
        title: "Programming, Data Structures and Algorithms",
        provider: "IIT Madras",
        cost: "Free",
        url: "https://nptel.ac.in/"
      }
    ]
  },
  {
    id: "python-core",
    title: "Python Programming & Problem Solving",
    branches: ["cse", "it", "aids", "ece", "eee", "mech", "biz"],
    years: ["year1", "year2", "year3", "fresher"],
    level: "Beginner → Intermediate",
    duration: "6–8 Weeks",
    summary: "Build fluency in Python syntax, OOP, scripting, automation, NumPy/Pandas basics, and clean software problem solving.",
    resources: [
      {
        platform: "edX",
        title: "CS50's Introduction to Programming with Python",
        provider: "Harvard University",
        cost: "Free Audit",
        url: "https://cs50.harvard.edu/python/"
      },
      {
        platform: "Coursera",
        title: "Python for Everybody Specialization",
        provider: "University of Michigan",
        cost: "Free Audit",
        url: "https://www.coursera.org/specializations/python"
      },
      {
        platform: "YouTube",
        title: "Python Full Course for Beginners",
        provider: "Programming with Mosh / Telusko",
        cost: "Free",
        url: "https://www.youtube.com/results?search_query=python+full+course+for+beginners"
      },
      {
        platform: "freeCodeCamp",
        title: "Scientific Computing with Python",
        provider: "freeCodeCamp.org",
        cost: "Free + Certificate",
        url: "https://www.freecodecamp.org/learn/scientific-computing-with-python/"
      }
    ]
  },
  {
    id: "java-oop",
    title: "Java Programming & Object-Oriented Design",
    branches: ["cse", "it", "aids"],
    years: ["year2", "year3", "year4", "fresher"],
    level: "Intermediate",
    duration: "8–10 Weeks",
    summary: "Master core Java, OOP principles, Collections Framework, multithreading, exception handling, and Spring Boot foundations.",
    resources: [
      {
        platform: "YouTube",
        title: "Java + DSA + OOP Complete Course",
        provider: "Kunal Kushwaha / Telusko",
        cost: "Free",
        url: "https://www.youtube.com/results?search_query=kunal+kushwaha+java+dsa+bootcamp"
      },
      {
        platform: "NPTEL",
        title: "Programming in Java",
        provider: "IIT Kharagpur",
        cost: "Free",
        url: "https://nptel.ac.in/"
      },
      {
        platform: "Coursera",
        title: "Java Programming and Software Engineering Fundamentals",
        provider: "Duke University",
        cost: "Free Audit",
        url: "https://www.coursera.org/specializations/java-programming"
      },
      {
        platform: "Docs",
        title: "Dev.java Official Learning Path",
        provider: "Oracle Java",
        cost: "Free",
        url: "https://dev.java/learn/"
      }
    ]
  },
  {
    id: "cpp-stl",
    title: "C++ & Standard Template Library (STL)",
    branches: ["cse", "it", "aids", "ece"],
    years: ["year1", "year2", "year3"],
    level: "Beginner → Intermediate",
    duration: "8 Weeks",
    summary: "Modern C++, object-oriented programming, templates, pointers, STL containers/iterators, and competitive programming speed.",
    resources: [
      {
        platform: "YouTube",
        title: "C++ Full Course & STL Complete Playlist",
        provider: "CodeHelp / Apna College",
        cost: "Free",
        url: "https://www.youtube.com/results?search_query=cpp+stl+full+course+competitive+programming"
      },
      {
        platform: "Docs",
        title: "LearnCpp.com — Modern C++ Guide",
        provider: "LearnCpp",
        cost: "Free",
        url: "https://www.learncpp.com/"
      },
      {
        platform: "Coursera",
        title: "C++ For C Programmers, Part A",
        provider: "UC Santa Cruz",
        cost: "Free Audit",
        url: "https://www.coursera.org/learn/c-plus-plus-a"
      }
    ]
  },
  {
    id: "dbms-sql",
    title: "Database Management Systems (DBMS) & SQL",
    branches: ["cse", "it", "aids", "biz"],
    years: ["year2", "year3", "year4", "fresher"],
    level: "Intermediate",
    duration: "6–8 Weeks",
    summary: "Relational modeling, ER diagrams, normalization, ACID transactions, indexing, PostgreSQL/MySQL queries, and interview SQL.",
    resources: [
      {
        platform: "YouTube",
        title: "Complete DBMS & SQL Placement Series",
        provider: "Gate Smashers / Love Babbar",
        cost: "Free",
        url: "https://www.youtube.com/results?search_query=dbms+full+course+sql+interview"
      },
      {
        platform: "NPTEL",
        title: "Data Base Management System",
        provider: "IIT Kharagpur",
        cost: "Free",
        url: "https://nptel.ac.in/"
      },
      {
        platform: "freeCodeCamp",
        title: "Relational Database Curriculum",
        provider: "freeCodeCamp.org",
        cost: "Free + Certificate",
        url: "https://www.freecodecamp.org/learn/relational-database/"
      },
      {
        platform: "Docs",
        title: "SQLBolt Interactive SQL Lessons",
        provider: "SQLBolt",
        cost: "Free",
        url: "https://sqlbolt.com/"
      }
    ]
  },
  {
    id: "os-cn",
    title: "Operating Systems & Computer Networks",
    branches: ["cse", "it", "ece"],
    years: ["year2", "year3", "year4", "fresher"],
    level: "Core CS",
    duration: "8–10 Weeks",
    summary: "Processes, CPU scheduling, deadlocks, virtual memory, TCP/IP, OSI model, routing, DNS, HTTP/HTTPS, and subnetting.",
    resources: [
      {
        platform: "YouTube",
        title: "Operating Systems & Computer Networks Complete Course",
        provider: "Gate Smashers / Neso Academy",
        cost: "Free",
        url: "https://www.youtube.com/results?search_query=neso+academy+operating+systems+computer+networks"
      },
      {
        platform: "NPTEL",
        title: "Operating System Fundamentals & Computer Networks",
        provider: "IIT Kharagpur",
        cost: "Free",
        url: "https://nptel.ac.in/"
      },
      {
        platform: "Docs",
        title: "Cisco Networking Academy — Networking Basics",
        provider: "Cisco NetAcad",
        cost: "Free",
        url: "https://www.netacad.com/"
      }
    ]
  },
  {
    id: "fullstack-web",
    title: "Full-Stack Web Engineering",
    branches: ["cse", "it", "aids"],
    years: ["year2", "year3", "year4", "fresher"],
    level: "Intermediate",
    duration: "12 Weeks",
    summary: "Build production web apps with HTML/CSS, JavaScript, React, Node.js, REST APIs, authentication, and cloud databases.",
    resources: [
      {
        platform: "freeCodeCamp",
        title: "Full-Stack Web Development Curriculum",
        provider: "freeCodeCamp.org",
        cost: "Free + Certificate",
        url: "https://www.freecodecamp.org/learn/"
      },
      {
        platform: "YouTube",
        title: "Full-Stack JavaScript, React & Node.js Bootcamp",
        provider: "freeCodeCamp / Traversy Media",
        cost: "Free",
        url: "https://www.youtube.com/results?search_query=full+stack+web+development+full+course+react+node"
      },
      {
        platform: "Coursera",
        title: "Meta Front-End & Back-End Developer Certificates",
        provider: "Meta on Coursera",
        cost: "Free Audit / Paid Cert",
        url: "https://www.coursera.org/professional-certificates/meta-front-end-developer"
      },
      {
        platform: "Docs",
        title: "MDN Web Docs & Full-Stack Roadmap",
        provider: "Mozilla / roadmap.sh",
        cost: "Free",
        url: "https://roadmap.sh/full-stack"
      }
    ]
  },
  {
    id: "ai-ml-systems",
    title: "Machine Learning & Applied AI Systems",
    branches: ["cse", "it", "aids", "ece"],
    years: ["year2", "year3", "year4", "fresher"],
    level: "Intermediate → Advanced",
    duration: "14 Weeks",
    summary: "Learn Python for Data Science, Supervised/Unsupervised ML, Deep Learning, and LLM application design.",
    resources: [
      {
        platform: "Coursera",
        title: "Machine Learning Specialization",
        provider: "Andrew Ng · DeepLearning.AI & Stanford",
        cost: "Free Audit / Paid Cert",
        url: "https://www.coursera.org/specializations/machine-learning-introduction"
      },
      {
        platform: "YouTube",
        title: "Neural Networks: Zero to Hero",
        provider: "Andrej Karpathy",
        cost: "Free",
        url: "https://www.youtube.com/results?search_query=andrej+karpathy+neural+networks+zero+to+hero"
      },
      {
        platform: "freeCodeCamp",
        title: "Machine Learning with Python",
        provider: "freeCodeCamp.org",
        cost: "Free + Certificate",
        url: "https://www.freecodecamp.org/learn/machine-learning-with-python/"
      },
      {
        platform: "NPTEL",
        title: "Introduction to Machine Learning",
        provider: "IIT Kharagpur / IIT Madras",
        cost: "Free",
        url: "https://nptel.ac.in/"
      }
    ]
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity & Ethical Hacking Fundamentals",
    branches: ["cse", "it", "ece"],
    years: ["year2", "year3", "year4", "fresher"],
    level: "Beginner → Intermediate",
    duration: "10 Weeks",
    summary: "Linux essentials, network security, OWASP Top 10 web vulnerabilities, cryptography basics, and defensive security labs.",
    resources: [
      {
        platform: "Coursera",
        title: "Google Cybersecurity Professional Certificate",
        provider: "Google on Coursera",
        cost: "Free Audit / Paid Cert",
        url: "https://www.coursera.org/professional-certificates/google-cybersecurity"
      },
      {
        platform: "YouTube",
        title: "Ethical Hacking & Network Security Full Course",
        provider: "NetworkChuck / The Cyber Mentor",
        cost: "Free",
        url: "https://www.youtube.com/results?search_query=ethical+hacking+full+course+beginners+linux+networking"
      },
      {
        platform: "Docs",
        title: "Cyber Security Interactive Roadmap",
        provider: "roadmap.sh / Cisco NetAcad",
        cost: "Free",
        url: "https://roadmap.sh/cyber-security"
      }
    ]
  },
  {
    id: "cloud-devops-placement",
    title: "Cloud, DevOps & Fresher Placement Prep",
    branches: ["cse", "it", "aids"],
    years: ["year3", "year4", "fresher"],
    level: "Job-Ready",
    duration: "8–10 Weeks",
    summary: "Linux, Git, Docker, CI/CD, System Design basics, resume craft, and technical interview preparation.",
    resources: [
      {
        platform: "YouTube",
        title: "System Design & DevOps Roadmap for Freshers",
        provider: "TechWorld with Nana / Gaurav Sen",
        cost: "Free",
        url: "https://www.youtube.com/results?search_query=system+design+for+beginners+interview+prep"
      },
      {
        platform: "Coursera",
        title: "Google Cloud Computing Foundations",
        provider: "Google Cloud",
        cost: "Free Audit / Paid Cert",
        url: "https://www.coursera.org/googlecloud"
      },
      {
        platform: "Docs",
        title: "DevOps & Backend Engineering Interactive Roadmaps",
        provider: "roadmap.sh",
        cost: "Free",
        url: "https://roadmap.sh/devops"
      }
    ]
  },
  {
    id: "ui-ux-design",
    title: "UI/UX & Product Design Systems",
    branches: ["cse", "it", "aids", "biz"],
    years: ["year1", "year2", "year3", "year4", "fresher"],
    level: "Beginner → Job-Ready",
    duration: "8 Weeks",
    summary: "Design thinking, Figma prototyping, visual hierarchy, typography, responsive design systems, and UX case study portfolios.",
    resources: [
      {
        platform: "Coursera",
        title: "Google UX Design Professional Certificate",
        provider: "Google on Coursera",
        cost: "Free Audit / Paid Cert",
        url: "https://www.coursera.org/professional-certificates/google-ux-design"
      },
      {
        platform: "YouTube",
        title: "Figma UI/UX Design Complete Course",
        provider: "Flux Academy / DesignCourse",
        cost: "Free",
        url: "https://www.youtube.com/results?search_query=figma+ui+ux+design+full+course"
      },
      {
        platform: "Docs",
        title: "UX Design Roadmap & Design Systems Guide",
        provider: "roadmap.sh",
        cost: "Free",
        url: "https://roadmap.sh/ux-design"
      }
    ]
  },
  {
    id: "embedded-vlsi",
    title: "Embedded Systems, IoT & VLSI Design",
    branches: ["ece", "eee"],
    years: ["year1", "year2", "year3", "year4", "fresher"],
    level: "Beginner → Job-Ready",
    duration: "10 Weeks",
    summary: "Digital electronics, microcontrollers (STM32/ESP32), Verilog HDL, PCB fundamentals, and core placements.",
    resources: [
      {
        platform: "NPTEL",
        title: "Introduction to Embedded System Design & VLSI",
        provider: "IIT Delhi / IIT Madras",
        cost: "Free",
        url: "https://nptel.ac.in/"
      },
      {
        platform: "YouTube",
        title: "Digital Electronics & Embedded C Complete Course",
        provider: "Neso Academy / FastBit Embedded",
        cost: "Free",
        url: "https://www.youtube.com/results?search_query=neso+academy+digital+electronics+embedded+systems"
      },
      {
        platform: "Coursera",
        title: "Introduction to Embedded Systems Software",
        provider: "University of Colorado Boulder",
        cost: "Free Audit / Paid Cert",
        url: "https://www.coursera.org/learn/introduction-embedded-systems"
      }
    ]
  },
  {
    id: "cad-ev-mech",
    title: "CAD Modeling, Robotics & EV Systems",
    branches: ["mech", "eee"],
    years: ["year1", "year2", "year3", "year4", "fresher"],
    level: "Beginner → Job-Ready",
    duration: "10 Weeks",
    summary: "3D CAD (SolidWorks / Fusion 360), FEA simulation, manufacturing design, and Electric Vehicle fundamentals.",
    resources: [
      {
        platform: "NPTEL",
        title: "Electric Vehicles & Product Design Engineering",
        provider: "IIT Delhi / IIT Guwahati",
        cost: "Free",
        url: "https://nptel.ac.in/"
      },
      {
        platform: "YouTube",
        title: "CAD, SolidWorks & Fusion 360 Practical Projects",
        provider: "Product Design Online / CAD CAM Tutorial",
        cost: "Free",
        url: "https://www.youtube.com/results?search_query=fusion+360+solidworks+full+course+mechanical"
      },
      {
        platform: "Coursera",
        title: "Autodesk CAD/CAM/CAE for Mechanical Engineering",
        provider: "Autodesk on Coursera",
        cost: "Free Audit / Paid Cert",
        url: "https://www.coursera.org/specializations/autodesk-cad-cam-cae-mechanical-engineering"
      }
    ]
  },
  {
    id: "civil-bim",
    title: "Structural Design, AutoCAD & BIM",
    branches: ["civil"],
    years: ["year1", "year2", "year3", "year4", "fresher"],
    level: "Beginner → Job-Ready",
    duration: "10 Weeks",
    summary: "AutoCAD drafting, Revit BIM workflows, structural analysis, and modern construction project management.",
    resources: [
      {
        platform: "NPTEL",
        title: "Structural Analysis & Construction Management",
        provider: "IIT Madras / IIT Roorkee",
        cost: "Free",
        url: "https://nptel.ac.in/"
      },
      {
        platform: "YouTube",
        title: "AutoCAD Civil & Revit BIM Complete Tutorials",
        provider: "SourceCAD / Balkan Architect",
        cost: "Free",
        url: "https://www.youtube.com/results?search_query=autocad+revit+bim+civil+engineering+course"
      },
      {
        platform: "Coursera",
        title: "Construction Management Specialization",
        provider: "Columbia University",
        cost: "Free Audit / Paid Cert",
        url: "https://www.coursera.org/specializations/construction-management"
      }
    ]
  },
  {
    id: "product-finance-analytics",
    title: "Business Analytics, Product & Finance Launchpad",
    branches: ["biz", "cse", "it", "aids"],
    years: ["year2", "year3", "year4", "fresher"],
    level: "Beginner → Job-Ready",
    duration: "8 Weeks",
    summary: "SQL, Excel, Power BI dashboards, financial modeling, product thinking, and analyst interview prep.",
    resources: [
      {
        platform: "Coursera",
        title: "Google Data Analytics Professional Certificate",
        provider: "Google on Coursera",
        cost: "Free Audit / Paid Cert",
        url: "https://www.coursera.org/professional-certificates/google-data-analytics"
      },
      {
        platform: "YouTube",
        title: "SQL, Power BI & Excel Portfolio Projects",
        provider: "Alex The Analyst",
        cost: "Free",
        url: "https://www.youtube.com/results?search_query=alex+the+analyst+data+analyst+bootcamp"
      },
      {
        platform: "Khan Academy",
        title: "Finance, Capital Markets & Statistics",
        provider: "Khan Academy",
        cost: "Free",
        url: "https://www.khanacademy.org/economics-finance-domain/core-finance"
      }
    ]
  }
];
