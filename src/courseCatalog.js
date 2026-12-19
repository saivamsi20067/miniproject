// src/courseCatalog.js — Curated 16-Course Catalog with Verified Direct YouTube & NPTEL Course Links

export const BRANCHES = [
  {
    "id": "cse",
    "label": "Computer Science (CSE)",
    "icon": "💻"
  },
  {
    "id": "it",
    "label": "Information Technology (IT)",
    "icon": "🌐"
  },
  {
    "id": "aids",
    "label": "AI & Data Science",
    "icon": "🤖"
  },
  {
    "id": "ece",
    "label": "Electronics & Comm. (ECE)",
    "icon": "📡"
  },
  {
    "id": "eee",
    "label": "Electrical (EEE)",
    "icon": "⚡"
  },
  {
    "id": "mech",
    "label": "Mechanical Engineering",
    "icon": "⚙️"
  },
  {
    "id": "civil",
    "label": "Civil Engineering",
    "icon": "🏗️"
  },
  {
    "id": "biz",
    "label": "BBA / MBA / Finance",
    "icon": "📊"
  }
];

export const YEARS = [
  {
    "id": "year1",
    "label": "1st Year Student",
    "badge": "Foundations"
  },
  {
    "id": "year2",
    "label": "2nd Year Student",
    "badge": "Core Skills"
  },
  {
    "id": "year3",
    "label": "3rd Year Student",
    "badge": "Internships & Projects"
  },
  {
    "id": "year4",
    "label": "4th Year (Final Year)",
    "badge": "Placement Ready"
  },
  {
    "id": "fresher",
    "label": "Newly Graduated / Fresher",
    "badge": "Job & Career Launch"
  }
];

export const YOUTUBE_OPTIONS = {
  "c-programming": [
    {
      "videoId": "KJgsSFOSQv0",
      "title": "C Programming Tutorial for Beginners",
      "creator": "freeCodeCamp.org",
      "tag": "Full Course"
    },
    {
      "videoId": "xND0t1pr3KY",
      "title": "C Programming Full Course (2025 Edition)",
      "creator": "Bro Code",
      "tag": "Beginner Friendly"
    },
    {
      "videoId": "87SH2Cn0s9A",
      "title": "C Programming Complete 4-Hour Course",
      "creator": "Bro Code",
      "tag": "Hands-On"
    }
  ],
  "data-structures": [
    {
      "videoId": "RBSGKlAvoiM",
      "title": "Data Structures Easy to Advanced (Google Engineer)",
      "creator": "freeCodeCamp.org",
      "tag": "In-Depth"
    },
    {
      "videoId": "CBYHwZcbD-s",
      "title": "Data Structures and Algorithms Full Course",
      "creator": "Bro Code",
      "tag": "Visual Guide"
    },
    {
      "videoId": "eAN5rFF53dA",
      "title": "Recursion Explained from Scratch (A2Z DSA Sheet)",
      "creator": "takeUforward (Striver)",
      "tag": "Interview Prep"
    }
  ],
  "python-core": [
    {
      "videoId": "K5KVEU3aaeQ",
      "title": "Python Full Course for Beginners (Updated)",
      "creator": "Programming with Mosh",
      "tag": "Full Course"
    },
    {
      "videoId": "_uQrJ0TkZlc",
      "title": "Python Complete 6-Hour Bootcamp",
      "creator": "Programming with Mosh",
      "tag": "Project-Based"
    }
  ],
  "java-oop": [
    {
      "videoId": "xk4_1vDrzzo",
      "title": "Java Full Course for Free (12 Hours)",
      "creator": "Bro Code",
      "tag": "Full Course"
    },
    {
      "videoId": "Q0feA6qkSbM",
      "title": "Complete Java Course for Beginners (5 Hours)",
      "creator": "Java Tutorial Series",
      "tag": "Fast Track"
    }
  ],
  "cpp-stl": [
    {
      "videoId": "-TkoO8Z07hI",
      "title": "C++ Full Course for Free (6 Hours)",
      "creator": "Bro Code",
      "tag": "Full Course"
    },
    {
      "videoId": "vLnPwxZdW4Y",
      "title": "C++ Tutorial for Beginners — Full Course",
      "creator": "freeCodeCamp.org",
      "tag": "Beginner Friendly"
    },
    {
      "videoId": "ZzaPdXTrSb8",
      "title": "Learn C++ in 1 Hour",
      "creator": "Programming with Mosh",
      "tag": "Crash Course"
    }
  ],
  "dbms-sql": [
    {
      "videoId": "dl00fOOYLOM",
      "title": "Complete DBMS in 1 Video (With Notes)",
      "creator": "CodeHelp - by Babbar",
      "tag": "Placement Prep"
    },
    {
      "videoId": "HXV3zeQKqGY",
      "title": "SQL Tutorial — Full Database Course",
      "creator": "freeCodeCamp.org",
      "tag": "Full Course"
    },
    {
      "videoId": "7S_tz1z_5bA",
      "title": "SQL Course for Beginners (MySQL)",
      "creator": "Programming with Mosh",
      "tag": "Hands-On"
    }
  ],
  "os-cn": [
    {
      "videoId": "vBURTt97EkA",
      "title": "Introduction to Operating Systems (OS Series)",
      "creator": "Neso Academy",
      "tag": "University Core"
    },
    {
      "videoId": "IPvYjXCsTg8",
      "title": "Computer Networking Full Course (OSI & TCP/IP)",
      "creator": "Kunal Kushwaha",
      "tag": "Deep Dive"
    },
    {
      "videoId": "uTca_LFra94",
      "title": "Computer Networks Full Course in 1 Hour",
      "creator": "Shivansh Vasu",
      "tag": "Exam Revision"
    }
  ],
  "fullstack-web": [
    {
      "videoId": "nu_pCVPKzTk",
      "title": "Full Stack Web Development (HTML, CSS, JS, Node, MongoDB)",
      "creator": "freeCodeCamp.org",
      "tag": "Full Course"
    },
    {
      "videoId": "TtPXvEcE11E",
      "title": "React Tutorial Full Course — Beginner to Pro",
      "creator": "SuperSimpleDev",
      "tag": "Modern React"
    },
    {
      "videoId": "CgkZ7MvWUAA",
      "title": "React Full Course for Free",
      "creator": "Bro Code",
      "tag": "Hands-On"
    }
  ],
  "ai-ml-systems": [
    {
      "videoId": "i_LwzRVP7bg",
      "title": "Machine Learning for Everybody — Full Course",
      "creator": "freeCodeCamp.org",
      "tag": "Beginner Friendly"
    },
    {
      "videoId": "NWONeJKn6kc",
      "title": "Machine Learning Course for Beginners",
      "creator": "freeCodeCamp.org",
      "tag": "Theory + Code"
    },
    {
      "videoId": "VMj-3S1tku0",
      "title": "Neural Networks: Zero to Hero (micrograd)",
      "creator": "Andrej Karpathy",
      "tag": "Deep Dive"
    }
  ],
  "cybersecurity": [
    {
      "videoId": "ug8W0sFiVJo",
      "title": "Hands-On Cybersecurity & Ethical Hacking Full Course",
      "creator": "freeCodeCamp.org",
      "tag": "2026 Full Course"
    },
    {
      "videoId": "3Kq1MIfTWCE",
      "title": "Network Penetration Testing for Beginners",
      "creator": "freeCodeCamp / The Cyber Mentor",
      "tag": "Lab Focused"
    }
  ],
  "cloud-devops-placement": [
    {
      "videoId": "VTSGKL_hRw0",
      "title": "Free DevOps Bootcamp: Full Course",
      "creator": "DevOps Founding Engineer",
      "tag": "Full Course"
    },
    {
      "videoId": "m8Icp_Cid5o",
      "title": "System Design for Beginners Course",
      "creator": "freeCodeCamp.org",
      "tag": "Interview Prep"
    },
    {
      "videoId": "RwIhQg7Gxz0",
      "title": "DevOps Full Course Tutorial for Beginners",
      "creator": "Simplilearn",
      "tag": "Complete Guide"
    }
  ],
  "ui-ux-design": [
    {
      "videoId": "WqWldGvZdNw",
      "title": "Learn Complete Figma in 3 Hours (Full Course)",
      "creator": "Figma Mastercourse",
      "tag": "Full Course"
    },
    {
      "videoId": "jQ1sfKIl50E",
      "title": "Figma Tutorial for Beginners (Crash Course)",
      "creator": "Flux Academy",
      "tag": "Crash Course"
    }
  ],
  "embedded-vlsi": [
    {
      "videoId": "zJ-LqeX_fLU",
      "title": "Arduino & Electronics Course for Beginners",
      "creator": "freeCodeCamp.org",
      "tag": "Full Course"
    },
    {
      "videoId": "DPqiIzK97K0",
      "title": "Arduino Course for Everybody",
      "creator": "freeCodeCamp.org",
      "tag": "Hands-On"
    },
    {
      "videoId": "2xXErGeeb_Q",
      "title": "Introduction to Digital Electronics",
      "creator": "Neso Academy",
      "tag": "Core Theory"
    }
  ],
  "cad-ev-mech": [
    {
      "videoId": "9acHdJLdDa8",
      "title": "Full Course in SolidWorks — Beginner to Advanced",
      "creator": "SolidWorks Tutorial",
      "tag": "Full Course"
    },
    {
      "videoId": "gKGP1iFhd1s",
      "title": "Fusion 360 Complete Tutorial — Beginner to Expert",
      "creator": "CAD Engineering",
      "tag": "3D Modeling"
    }
  ],
  "civil-bim": [
    {
      "videoId": "ySQLJ41L_t4",
      "title": "AutoCAD Tutorial for Civil Engineers — Complete Course",
      "creator": "SourceCAD",
      "tag": "Civil Core"
    },
    {
      "videoId": "jl83-Kn6CAI",
      "title": "Revit Complete Tutorial (Civil + Architecture + Structure)",
      "creator": "CADD MANIAC",
      "tag": "12.5-Hr BIM"
    },
    {
      "videoId": "hthQ1WDtXs8",
      "title": "AutoCAD Complete Course for Beginners (3+ Hours)",
      "creator": "AutoCAD Guide",
      "tag": "Fast Track"
    }
  ],
  "product-finance-analytics": [
    {
      "videoId": "PSNXoAs2FtQ",
      "title": "Data Analyst Bootcamp (SQL, Tableau, Power BI, Python, Excel)",
      "creator": "freeCodeCamp / Alex The Analyst",
      "tag": "Full Bootcamp"
    },
    {
      "videoId": "cnjhHZNJEDk",
      "title": "2026 Free Data Analyst Bootcamp (24+ Hours)",
      "creator": "Alex The Analyst",
      "tag": "Complete Track"
    },
    {
      "videoId": "wQQR60KtnFY",
      "title": "Ultimate Data Analyst Bootcamp + Portfolio Projects",
      "creator": "Alex The Analyst",
      "tag": "Project-Based"
    }
  ]
};

export const NPTEL_DIRECT_COURSES = {
  "c-programming": {
    "title": "Problem Solving through Programming in C",
    "provider": "IIT Kharagpur",
    "url": "https://nptel.ac.in/courses/106105171"
  },
  "data-structures": {
    "title": "Programming, Data Structures and Algorithms using C",
    "provider": "IIT Madras",
    "url": "https://nptel.ac.in/courses/106106127"
  },
  "python-core": {
    "title": "The Joy of Computing using Python",
    "provider": "IIT Ropar",
    "url": "https://nptel.ac.in/courses/106106182"
  },
  "java-oop": {
    "title": "Programming in Java",
    "provider": "IIT Kharagpur",
    "url": "https://nptel.ac.in/courses/106105191"
  },
  "cpp-stl": {
    "title": "Programming in Modern C++",
    "provider": "IIT Kharagpur",
    "url": "https://nptel.ac.in/courses/106105234"
  },
  "dbms-sql": {
    "title": "Data Base Management System",
    "provider": "IIT Kharagpur",
    "url": "https://nptel.ac.in/courses/106105175"
  },
  "os-cn": [
    {
      "title": "Operating System Fundamentals",
      "provider": "IIT Kharagpur",
      "url": "https://nptel.ac.in/courses/106105214"
    },
    {
      "title": "Computer Networks and Internet Protocol",
      "provider": "IIT Kharagpur",
      "url": "https://nptel.ac.in/courses/106105183"
    }
  ],
  "ai-ml-systems": {
    "title": "Introduction to Machine Learning",
    "provider": "IIT Madras",
    "url": "https://nptel.ac.in/courses/106106139"
  },
  "cybersecurity": {
    "title": "Ethical Hacking",
    "provider": "IIT Kharagpur",
    "url": "https://nptel.ac.in/courses/106105217"
  },
  "cloud-devops-placement": {
    "title": "Google Cloud Computing Foundations",
    "provider": "IIT Kharagpur",
    "url": "https://nptel.ac.in/courses/106105223"
  },
  "embedded-vlsi": {
    "title": "Embedded Systems Design",
    "provider": "IIT Kharagpur",
    "url": "https://nptel.ac.in/courses/106105159"
  },
  "cad-ev-mech": [
    {
      "title": "Electric Vehicles and Renewable Energy",
      "provider": "IIT Madras",
      "url": "https://nptel.ac.in/courses/108106182"
    },
    {
      "title": "Product Design and Development",
      "provider": "IIT Roorkee",
      "url": "https://nptel.ac.in/courses/112107217"
    }
  ],
  "civil-bim": {
    "title": "Structural Analysis-I",
    "provider": "IIT Kharagpur",
    "url": "https://nptel.ac.in/courses/105105166"
  },
  "product-finance-analytics": {
    "title": "Business Intelligence & Analytics",
    "provider": "IIT Madras",
    "url": "https://nptel.ac.in/courses/106106361"
  }
};

export const COURSES = [
  {
    "id": "c-programming",
    "title": "C Programming Language Mastery",
    "branches": [
      "cse",
      "it",
      "aids",
      "ece",
      "eee",
      "mech"
    ],
    "years": [
      "year1",
      "year2"
    ],
    "level": "Beginner",
    "duration": "6–8 Weeks",
    "summary": "Learn C from scratch: syntax, control flow, arrays, pointers, dynamic memory allocation, structures, and file handling.",
    "resources": [
      {
        "id": "c-programming-yt-KJgsSFOSQv0",
        "platform": "YouTube",
        "videoId": "KJgsSFOSQv0",
        "title": "C Programming Tutorial for Beginners",
        "provider": "freeCodeCamp.org",
        "tag": "Full Course",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=KJgsSFOSQv0"
      },
      {
        "id": "c-programming-yt-xND0t1pr3KY",
        "platform": "YouTube",
        "videoId": "xND0t1pr3KY",
        "title": "C Programming Full Course (2025 Edition)",
        "provider": "Bro Code",
        "tag": "Beginner Friendly",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=xND0t1pr3KY"
      },
      {
        "id": "c-programming-yt-87SH2Cn0s9A",
        "platform": "YouTube",
        "videoId": "87SH2Cn0s9A",
        "title": "C Programming Complete 4-Hour Course",
        "provider": "Bro Code",
        "tag": "Hands-On",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=87SH2Cn0s9A"
      },
      {
        "id": "c-programming-nptel-106105171",
        "platform": "NPTEL",
        "title": "Problem Solving through Programming in C",
        "provider": "IIT Kharagpur",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/106105171"
      },
      {
        "platform": "edX",
        "title": "CS50's Introduction to Computer Science (C Track)",
        "provider": "Harvard University",
        "cost": "Free Audit",
        "url": "https://cs50.harvard.edu/x/"
      },
      {
        "platform": "Coursera",
        "title": "C for Everyone: Programming Fundamentals",
        "provider": "UC Santa Cruz",
        "cost": "Free Audit",
        "url": "https://www.coursera.org/learn/c-for-everyone"
      }
    ]
  },
  {
    "id": "data-structures",
    "title": "Data Structures & Algorithms (DSA)",
    "branches": [
      "cse",
      "it",
      "aids",
      "ece"
    ],
    "years": [
      "year1",
      "year2",
      "year3",
      "year4",
      "fresher"
    ],
    "level": "Beginner → Advanced",
    "duration": "12–16 Weeks",
    "summary": "Master linked lists, stacks, queues, trees, heaps, graphs, recursion, dynamic programming, and technical interview patterns.",
    "resources": [
      {
        "id": "data-structures-yt-RBSGKlAvoiM",
        "platform": "YouTube",
        "videoId": "RBSGKlAvoiM",
        "title": "Data Structures Easy to Advanced (Google Engineer)",
        "provider": "freeCodeCamp.org",
        "tag": "In-Depth",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=RBSGKlAvoiM"
      },
      {
        "id": "data-structures-yt-CBYHwZcbD-s",
        "platform": "YouTube",
        "videoId": "CBYHwZcbD-s",
        "title": "Data Structures and Algorithms Full Course",
        "provider": "Bro Code",
        "tag": "Visual Guide",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=CBYHwZcbD-s"
      },
      {
        "id": "data-structures-yt-eAN5rFF53dA",
        "platform": "YouTube",
        "videoId": "eAN5rFF53dA",
        "title": "Recursion Explained from Scratch (A2Z DSA Sheet)",
        "provider": "takeUforward (Striver)",
        "tag": "Interview Prep",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=eAN5rFF53dA"
      },
      {
        "id": "data-structures-nptel-106106127",
        "platform": "NPTEL",
        "title": "Programming, Data Structures and Algorithms using C",
        "provider": "IIT Madras",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/106106127"
      },
      {
        "platform": "Coursera",
        "title": "Algorithms, Part I & II",
        "provider": "Princeton University",
        "cost": "Free Audit",
        "url": "https://www.coursera.org/learn/algorithms-part1"
      }
    ]
  },
  {
    "id": "python-core",
    "title": "Python Programming & Problem Solving",
    "branches": [
      "cse",
      "it",
      "aids",
      "ece",
      "eee",
      "mech",
      "biz"
    ],
    "years": [
      "year1",
      "year2",
      "year3",
      "fresher"
    ],
    "level": "Beginner → Intermediate",
    "duration": "6–8 Weeks",
    "summary": "Build fluency in Python syntax, OOP, scripting, automation, NumPy/Pandas basics, and clean software problem solving.",
    "resources": [
      {
        "id": "python-core-yt-K5KVEU3aaeQ",
        "platform": "YouTube",
        "videoId": "K5KVEU3aaeQ",
        "title": "Python Full Course for Beginners (Updated)",
        "provider": "Programming with Mosh",
        "tag": "Full Course",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=K5KVEU3aaeQ"
      },
      {
        "id": "python-core-yt-_uQrJ0TkZlc",
        "platform": "YouTube",
        "videoId": "_uQrJ0TkZlc",
        "title": "Python Complete 6-Hour Bootcamp",
        "provider": "Programming with Mosh",
        "tag": "Project-Based",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=_uQrJ0TkZlc"
      },
      {
        "id": "python-core-nptel-106106182",
        "platform": "NPTEL",
        "title": "The Joy of Computing using Python",
        "provider": "IIT Ropar",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/106106182"
      },
      {
        "platform": "edX",
        "title": "CS50's Introduction to Programming with Python",
        "provider": "Harvard University",
        "cost": "Free Audit",
        "url": "https://cs50.harvard.edu/python/"
      },
      {
        "platform": "Coursera",
        "title": "Python for Everybody Specialization",
        "provider": "University of Michigan",
        "cost": "Free Audit",
        "url": "https://www.coursera.org/specializations/python"
      },
      {
        "platform": "freeCodeCamp",
        "title": "Scientific Computing with Python",
        "provider": "freeCodeCamp.org",
        "cost": "Free + Certificate",
        "url": "https://www.freecodecamp.org/learn/scientific-computing-with-python/"
      }
    ]
  },
  {
    "id": "java-oop",
    "title": "Java Programming & Object-Oriented Design",
    "branches": [
      "cse",
      "it",
      "aids"
    ],
    "years": [
      "year2",
      "year3",
      "year4",
      "fresher"
    ],
    "level": "Intermediate",
    "duration": "8–10 Weeks",
    "summary": "Master core Java, OOP principles, Collections Framework, multithreading, exception handling, and Spring Boot foundations.",
    "resources": [
      {
        "id": "java-oop-yt-xk4_1vDrzzo",
        "platform": "YouTube",
        "videoId": "xk4_1vDrzzo",
        "title": "Java Full Course for Free (12 Hours)",
        "provider": "Bro Code",
        "tag": "Full Course",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=xk4_1vDrzzo"
      },
      {
        "id": "java-oop-yt-Q0feA6qkSbM",
        "platform": "YouTube",
        "videoId": "Q0feA6qkSbM",
        "title": "Complete Java Course for Beginners (5 Hours)",
        "provider": "Java Tutorial Series",
        "tag": "Fast Track",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=Q0feA6qkSbM"
      },
      {
        "id": "java-oop-nptel-106105191",
        "platform": "NPTEL",
        "title": "Programming in Java",
        "provider": "IIT Kharagpur",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/106105191"
      },
      {
        "platform": "Coursera",
        "title": "Java Programming and Software Engineering Fundamentals",
        "provider": "Duke University",
        "cost": "Free Audit",
        "url": "https://www.coursera.org/specializations/java-programming"
      },
      {
        "platform": "Docs",
        "title": "Dev.java Official Learning Path",
        "provider": "Oracle Java",
        "cost": "Free",
        "url": "https://dev.java/learn/"
      }
    ]
  },
  {
    "id": "cpp-stl",
    "title": "C++ & Standard Template Library (STL)",
    "branches": [
      "cse",
      "it",
      "aids",
      "ece"
    ],
    "years": [
      "year1",
      "year2",
      "year3"
    ],
    "level": "Beginner → Intermediate",
    "duration": "8 Weeks",
    "summary": "Modern C++, object-oriented programming, templates, pointers, STL containers/iterators, and competitive programming speed.",
    "resources": [
      {
        "id": "cpp-stl-yt--TkoO8Z07hI",
        "platform": "YouTube",
        "videoId": "-TkoO8Z07hI",
        "title": "C++ Full Course for Free (6 Hours)",
        "provider": "Bro Code",
        "tag": "Full Course",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=-TkoO8Z07hI"
      },
      {
        "id": "cpp-stl-yt-vLnPwxZdW4Y",
        "platform": "YouTube",
        "videoId": "vLnPwxZdW4Y",
        "title": "C++ Tutorial for Beginners — Full Course",
        "provider": "freeCodeCamp.org",
        "tag": "Beginner Friendly",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=vLnPwxZdW4Y"
      },
      {
        "id": "cpp-stl-yt-ZzaPdXTrSb8",
        "platform": "YouTube",
        "videoId": "ZzaPdXTrSb8",
        "title": "Learn C++ in 1 Hour",
        "provider": "Programming with Mosh",
        "tag": "Crash Course",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=ZzaPdXTrSb8"
      },
      {
        "id": "cpp-stl-nptel-106105234",
        "platform": "NPTEL",
        "title": "Programming in Modern C++",
        "provider": "IIT Kharagpur",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/106105234"
      },
      {
        "platform": "Docs",
        "title": "LearnCpp.com — Modern C++ Guide",
        "provider": "LearnCpp",
        "cost": "Free",
        "url": "https://www.learncpp.com/"
      },
      {
        "platform": "Coursera",
        "title": "C++ For C Programmers, Part A",
        "provider": "UC Santa Cruz",
        "cost": "Free Audit",
        "url": "https://www.coursera.org/learn/c-plus-plus-a"
      }
    ]
  },
  {
    "id": "dbms-sql",
    "title": "Database Management Systems (DBMS) & SQL",
    "branches": [
      "cse",
      "it",
      "aids",
      "biz"
    ],
    "years": [
      "year2",
      "year3",
      "year4",
      "fresher"
    ],
    "level": "Intermediate",
    "duration": "6–8 Weeks",
    "summary": "Relational modeling, ER diagrams, normalization, ACID transactions, indexing, PostgreSQL/MySQL queries, and interview SQL.",
    "resources": [
      {
        "id": "dbms-sql-yt-dl00fOOYLOM",
        "platform": "YouTube",
        "videoId": "dl00fOOYLOM",
        "title": "Complete DBMS in 1 Video (With Notes)",
        "provider": "CodeHelp - by Babbar",
        "tag": "Placement Prep",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=dl00fOOYLOM"
      },
      {
        "id": "dbms-sql-yt-HXV3zeQKqGY",
        "platform": "YouTube",
        "videoId": "HXV3zeQKqGY",
        "title": "SQL Tutorial — Full Database Course",
        "provider": "freeCodeCamp.org",
        "tag": "Full Course",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=HXV3zeQKqGY"
      },
      {
        "id": "dbms-sql-yt-7S_tz1z_5bA",
        "platform": "YouTube",
        "videoId": "7S_tz1z_5bA",
        "title": "SQL Course for Beginners (MySQL)",
        "provider": "Programming with Mosh",
        "tag": "Hands-On",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=7S_tz1z_5bA"
      },
      {
        "id": "dbms-sql-nptel-106105175",
        "platform": "NPTEL",
        "title": "Data Base Management System",
        "provider": "IIT Kharagpur",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/106105175"
      },
      {
        "platform": "freeCodeCamp",
        "title": "Relational Database Curriculum",
        "provider": "freeCodeCamp.org",
        "cost": "Free + Certificate",
        "url": "https://www.freecodecamp.org/learn/relational-database/"
      },
      {
        "platform": "Docs",
        "title": "SQLBolt Interactive SQL Lessons",
        "provider": "SQLBolt",
        "cost": "Free",
        "url": "https://sqlbolt.com/"
      }
    ]
  },
  {
    "id": "os-cn",
    "title": "Operating Systems & Computer Networks",
    "branches": [
      "cse",
      "it",
      "ece"
    ],
    "years": [
      "year2",
      "year3",
      "year4",
      "fresher"
    ],
    "level": "Core CS",
    "duration": "8–10 Weeks",
    "summary": "Processes, CPU scheduling, deadlocks, virtual memory, TCP/IP, OSI model, routing, DNS, HTTP/HTTPS, and subnetting.",
    "resources": [
      {
        "id": "os-cn-yt-vBURTt97EkA",
        "platform": "YouTube",
        "videoId": "vBURTt97EkA",
        "title": "Introduction to Operating Systems (OS Series)",
        "provider": "Neso Academy",
        "tag": "University Core",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=vBURTt97EkA"
      },
      {
        "id": "os-cn-yt-IPvYjXCsTg8",
        "platform": "YouTube",
        "videoId": "IPvYjXCsTg8",
        "title": "Computer Networking Full Course (OSI & TCP/IP)",
        "provider": "Kunal Kushwaha",
        "tag": "Deep Dive",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=IPvYjXCsTg8"
      },
      {
        "id": "os-cn-yt-uTca_LFra94",
        "platform": "YouTube",
        "videoId": "uTca_LFra94",
        "title": "Computer Networks Full Course in 1 Hour",
        "provider": "Shivansh Vasu",
        "tag": "Exam Revision",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=uTca_LFra94"
      },
      {
        "id": "os-cn-nptel-106105214",
        "platform": "NPTEL",
        "title": "Operating System Fundamentals",
        "provider": "IIT Kharagpur",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/106105214"
      },
      {
        "id": "os-cn-nptel-106105183",
        "platform": "NPTEL",
        "title": "Computer Networks and Internet Protocol",
        "provider": "IIT Kharagpur",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/106105183"
      },
      {
        "platform": "Docs",
        "title": "Cisco Networking Academy — Networking Basics",
        "provider": "Cisco NetAcad",
        "cost": "Free",
        "url": "https://www.netacad.com/"
      }
    ]
  },
  {
    "id": "fullstack-web",
    "title": "Full-Stack Web Engineering",
    "branches": [
      "cse",
      "it",
      "aids"
    ],
    "years": [
      "year2",
      "year3",
      "year4",
      "fresher"
    ],
    "level": "Intermediate",
    "duration": "12 Weeks",
    "summary": "Build production web apps with HTML/CSS, JavaScript, React, Node.js, REST APIs, authentication, and cloud databases.",
    "resources": [
      {
        "id": "fullstack-web-yt-nu_pCVPKzTk",
        "platform": "YouTube",
        "videoId": "nu_pCVPKzTk",
        "title": "Full Stack Web Development (HTML, CSS, JS, Node, MongoDB)",
        "provider": "freeCodeCamp.org",
        "tag": "Full Course",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=nu_pCVPKzTk"
      },
      {
        "id": "fullstack-web-yt-TtPXvEcE11E",
        "platform": "YouTube",
        "videoId": "TtPXvEcE11E",
        "title": "React Tutorial Full Course — Beginner to Pro",
        "provider": "SuperSimpleDev",
        "tag": "Modern React",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=TtPXvEcE11E"
      },
      {
        "id": "fullstack-web-yt-CgkZ7MvWUAA",
        "platform": "YouTube",
        "videoId": "CgkZ7MvWUAA",
        "title": "React Full Course for Free",
        "provider": "Bro Code",
        "tag": "Hands-On",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=CgkZ7MvWUAA"
      },
      {
        "platform": "freeCodeCamp",
        "title": "Full-Stack Web Development Curriculum",
        "provider": "freeCodeCamp.org",
        "cost": "Free + Certificate",
        "url": "https://www.freecodecamp.org/learn/"
      },
      {
        "platform": "Coursera",
        "title": "Meta Front-End & Back-End Developer Certificates",
        "provider": "Meta on Coursera",
        "cost": "Free Audit / Paid Cert",
        "url": "https://www.coursera.org/professional-certificates/meta-front-end-developer"
      },
      {
        "platform": "Docs",
        "title": "MDN Web Docs & Full-Stack Roadmap",
        "provider": "Mozilla / roadmap.sh",
        "cost": "Free",
        "url": "https://roadmap.sh/full-stack"
      }
    ]
  },
  {
    "id": "ai-ml-systems",
    "title": "Machine Learning & Applied AI Systems",
    "branches": [
      "cse",
      "it",
      "aids",
      "ece"
    ],
    "years": [
      "year2",
      "year3",
      "year4",
      "fresher"
    ],
    "level": "Intermediate → Advanced",
    "duration": "14 Weeks",
    "summary": "Learn Python for Data Science, Supervised/Unsupervised ML, Deep Learning, and LLM application design.",
    "resources": [
      {
        "id": "ai-ml-systems-yt-i_LwzRVP7bg",
        "platform": "YouTube",
        "videoId": "i_LwzRVP7bg",
        "title": "Machine Learning for Everybody — Full Course",
        "provider": "freeCodeCamp.org",
        "tag": "Beginner Friendly",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=i_LwzRVP7bg"
      },
      {
        "id": "ai-ml-systems-yt-NWONeJKn6kc",
        "platform": "YouTube",
        "videoId": "NWONeJKn6kc",
        "title": "Machine Learning Course for Beginners",
        "provider": "freeCodeCamp.org",
        "tag": "Theory + Code",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=NWONeJKn6kc"
      },
      {
        "id": "ai-ml-systems-yt-VMj-3S1tku0",
        "platform": "YouTube",
        "videoId": "VMj-3S1tku0",
        "title": "Neural Networks: Zero to Hero (micrograd)",
        "provider": "Andrej Karpathy",
        "tag": "Deep Dive",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=VMj-3S1tku0"
      },
      {
        "id": "ai-ml-systems-nptel-106106139",
        "platform": "NPTEL",
        "title": "Introduction to Machine Learning",
        "provider": "IIT Madras",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/106106139"
      },
      {
        "platform": "Coursera",
        "title": "Machine Learning Specialization",
        "provider": "Andrew Ng · DeepLearning.AI & Stanford",
        "cost": "Free Audit / Paid Cert",
        "url": "https://www.coursera.org/specializations/machine-learning-introduction"
      },
      {
        "platform": "freeCodeCamp",
        "title": "Machine Learning with Python",
        "provider": "freeCodeCamp.org",
        "cost": "Free + Certificate",
        "url": "https://www.freecodecamp.org/learn/machine-learning-with-python/"
      }
    ]
  },
  {
    "id": "cybersecurity",
    "title": "Cybersecurity & Ethical Hacking Fundamentals",
    "branches": [
      "cse",
      "it",
      "ece"
    ],
    "years": [
      "year2",
      "year3",
      "year4",
      "fresher"
    ],
    "level": "Beginner → Intermediate",
    "duration": "10 Weeks",
    "summary": "Linux essentials, network security, OWASP Top 10 web vulnerabilities, cryptography basics, and defensive security labs.",
    "resources": [
      {
        "id": "cybersecurity-yt-ug8W0sFiVJo",
        "platform": "YouTube",
        "videoId": "ug8W0sFiVJo",
        "title": "Hands-On Cybersecurity & Ethical Hacking Full Course",
        "provider": "freeCodeCamp.org",
        "tag": "2026 Full Course",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=ug8W0sFiVJo"
      },
      {
        "id": "cybersecurity-yt-3Kq1MIfTWCE",
        "platform": "YouTube",
        "videoId": "3Kq1MIfTWCE",
        "title": "Network Penetration Testing for Beginners",
        "provider": "freeCodeCamp / The Cyber Mentor",
        "tag": "Lab Focused",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=3Kq1MIfTWCE"
      },
      {
        "id": "cybersecurity-nptel-106105217",
        "platform": "NPTEL",
        "title": "Ethical Hacking",
        "provider": "IIT Kharagpur",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/106105217"
      },
      {
        "platform": "Coursera",
        "title": "Google Cybersecurity Professional Certificate",
        "provider": "Google on Coursera",
        "cost": "Free Audit / Paid Cert",
        "url": "https://www.coursera.org/professional-certificates/google-cybersecurity"
      },
      {
        "platform": "Docs",
        "title": "Cyber Security Interactive Roadmap",
        "provider": "roadmap.sh / Cisco NetAcad",
        "cost": "Free",
        "url": "https://roadmap.sh/cyber-security"
      }
    ]
  },
  {
    "id": "cloud-devops-placement",
    "title": "Cloud, DevOps & Fresher Placement Prep",
    "branches": [
      "cse",
      "it",
      "aids"
    ],
    "years": [
      "year3",
      "year4",
      "fresher"
    ],
    "level": "Job-Ready",
    "duration": "8–10 Weeks",
    "summary": "Linux, Git, Docker, CI/CD, System Design basics, resume craft, and technical interview preparation.",
    "resources": [
      {
        "id": "cloud-devops-placement-yt-VTSGKL_hRw0",
        "platform": "YouTube",
        "videoId": "VTSGKL_hRw0",
        "title": "Free DevOps Bootcamp: Full Course",
        "provider": "DevOps Founding Engineer",
        "tag": "Full Course",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=VTSGKL_hRw0"
      },
      {
        "id": "cloud-devops-placement-yt-m8Icp_Cid5o",
        "platform": "YouTube",
        "videoId": "m8Icp_Cid5o",
        "title": "System Design for Beginners Course",
        "provider": "freeCodeCamp.org",
        "tag": "Interview Prep",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=m8Icp_Cid5o"
      },
      {
        "id": "cloud-devops-placement-yt-RwIhQg7Gxz0",
        "platform": "YouTube",
        "videoId": "RwIhQg7Gxz0",
        "title": "DevOps Full Course Tutorial for Beginners",
        "provider": "Simplilearn",
        "tag": "Complete Guide",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=RwIhQg7Gxz0"
      },
      {
        "id": "cloud-devops-placement-nptel-106105223",
        "platform": "NPTEL",
        "title": "Google Cloud Computing Foundations",
        "provider": "IIT Kharagpur",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/106105223"
      },
      {
        "platform": "Coursera",
        "title": "Google Cloud Computing Foundations",
        "provider": "Google Cloud",
        "cost": "Free Audit / Paid Cert",
        "url": "https://www.coursera.org/googlecloud"
      },
      {
        "platform": "Docs",
        "title": "DevOps & Backend Engineering Interactive Roadmaps",
        "provider": "roadmap.sh",
        "cost": "Free",
        "url": "https://roadmap.sh/devops"
      }
    ]
  },
  {
    "id": "ui-ux-design",
    "title": "UI/UX & Product Design Systems",
    "branches": [
      "cse",
      "it",
      "aids",
      "biz"
    ],
    "years": [
      "year1",
      "year2",
      "year3",
      "year4",
      "fresher"
    ],
    "level": "Beginner → Job-Ready",
    "duration": "8 Weeks",
    "summary": "Design thinking, Figma prototyping, visual hierarchy, typography, responsive design systems, and UX case study portfolios.",
    "resources": [
      {
        "id": "ui-ux-design-yt-WqWldGvZdNw",
        "platform": "YouTube",
        "videoId": "WqWldGvZdNw",
        "title": "Learn Complete Figma in 3 Hours (Full Course)",
        "provider": "Figma Mastercourse",
        "tag": "Full Course",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=WqWldGvZdNw"
      },
      {
        "id": "ui-ux-design-yt-jQ1sfKIl50E",
        "platform": "YouTube",
        "videoId": "jQ1sfKIl50E",
        "title": "Figma Tutorial for Beginners (Crash Course)",
        "provider": "Flux Academy",
        "tag": "Crash Course",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=jQ1sfKIl50E"
      },
      {
        "platform": "Coursera",
        "title": "Google UX Design Professional Certificate",
        "provider": "Google on Coursera",
        "cost": "Free Audit / Paid Cert",
        "url": "https://www.coursera.org/professional-certificates/google-ux-design"
      },
      {
        "platform": "Docs",
        "title": "UX Design Roadmap & Design Systems Guide",
        "provider": "roadmap.sh",
        "cost": "Free",
        "url": "https://roadmap.sh/ux-design"
      }
    ]
  },
  {
    "id": "embedded-vlsi",
    "title": "Embedded Systems, IoT & VLSI Design",
    "branches": [
      "ece",
      "eee"
    ],
    "years": [
      "year1",
      "year2",
      "year3",
      "year4",
      "fresher"
    ],
    "level": "Beginner → Job-Ready",
    "duration": "10 Weeks",
    "summary": "Digital electronics, microcontrollers (STM32/ESP32), Verilog HDL, PCB fundamentals, and core placements.",
    "resources": [
      {
        "id": "embedded-vlsi-yt-zJ-LqeX_fLU",
        "platform": "YouTube",
        "videoId": "zJ-LqeX_fLU",
        "title": "Arduino & Electronics Course for Beginners",
        "provider": "freeCodeCamp.org",
        "tag": "Full Course",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=zJ-LqeX_fLU"
      },
      {
        "id": "embedded-vlsi-yt-DPqiIzK97K0",
        "platform": "YouTube",
        "videoId": "DPqiIzK97K0",
        "title": "Arduino Course for Everybody",
        "provider": "freeCodeCamp.org",
        "tag": "Hands-On",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=DPqiIzK97K0"
      },
      {
        "id": "embedded-vlsi-yt-2xXErGeeb_Q",
        "platform": "YouTube",
        "videoId": "2xXErGeeb_Q",
        "title": "Introduction to Digital Electronics",
        "provider": "Neso Academy",
        "tag": "Core Theory",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=2xXErGeeb_Q"
      },
      {
        "id": "embedded-vlsi-nptel-106105159",
        "platform": "NPTEL",
        "title": "Embedded Systems Design",
        "provider": "IIT Kharagpur",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/106105159"
      },
      {
        "platform": "Coursera",
        "title": "Introduction to Embedded Systems Software",
        "provider": "University of Colorado Boulder",
        "cost": "Free Audit / Paid Cert",
        "url": "https://www.coursera.org/learn/introduction-embedded-systems"
      }
    ]
  },
  {
    "id": "cad-ev-mech",
    "title": "CAD Modeling, Robotics & EV Systems",
    "branches": [
      "mech",
      "eee"
    ],
    "years": [
      "year1",
      "year2",
      "year3",
      "year4",
      "fresher"
    ],
    "level": "Beginner → Job-Ready",
    "duration": "10 Weeks",
    "summary": "3D CAD (SolidWorks / Fusion 360), FEA simulation, manufacturing design, and Electric Vehicle fundamentals.",
    "resources": [
      {
        "id": "cad-ev-mech-yt-9acHdJLdDa8",
        "platform": "YouTube",
        "videoId": "9acHdJLdDa8",
        "title": "Full Course in SolidWorks — Beginner to Advanced",
        "provider": "SolidWorks Tutorial",
        "tag": "Full Course",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=9acHdJLdDa8"
      },
      {
        "id": "cad-ev-mech-yt-gKGP1iFhd1s",
        "platform": "YouTube",
        "videoId": "gKGP1iFhd1s",
        "title": "Fusion 360 Complete Tutorial — Beginner to Expert",
        "provider": "CAD Engineering",
        "tag": "3D Modeling",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=gKGP1iFhd1s"
      },
      {
        "id": "cad-ev-mech-nptel-108106182",
        "platform": "NPTEL",
        "title": "Electric Vehicles and Renewable Energy",
        "provider": "IIT Madras",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/108106182"
      },
      {
        "id": "cad-ev-mech-nptel-112107217",
        "platform": "NPTEL",
        "title": "Product Design and Development",
        "provider": "IIT Roorkee",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/112107217"
      },
      {
        "platform": "Coursera",
        "title": "Autodesk CAD/CAM/CAE for Mechanical Engineering",
        "provider": "Autodesk on Coursera",
        "cost": "Free Audit / Paid Cert",
        "url": "https://www.coursera.org/specializations/autodesk-cad-cam-cae-mechanical-engineering"
      }
    ]
  },
  {
    "id": "civil-bim",
    "title": "Structural Design, AutoCAD & BIM",
    "branches": [
      "civil"
    ],
    "years": [
      "year1",
      "year2",
      "year3",
      "year4",
      "fresher"
    ],
    "level": "Beginner → Job-Ready",
    "duration": "10 Weeks",
    "summary": "AutoCAD drafting, Revit BIM workflows, structural analysis, and modern construction project management.",
    "resources": [
      {
        "id": "civil-bim-yt-ySQLJ41L_t4",
        "platform": "YouTube",
        "videoId": "ySQLJ41L_t4",
        "title": "AutoCAD Tutorial for Civil Engineers — Complete Course",
        "provider": "SourceCAD",
        "tag": "Civil Core",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=ySQLJ41L_t4"
      },
      {
        "id": "civil-bim-yt-jl83-Kn6CAI",
        "platform": "YouTube",
        "videoId": "jl83-Kn6CAI",
        "title": "Revit Complete Tutorial (Civil + Architecture + Structure)",
        "provider": "CADD MANIAC",
        "tag": "12.5-Hr BIM",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=jl83-Kn6CAI"
      },
      {
        "id": "civil-bim-yt-hthQ1WDtXs8",
        "platform": "YouTube",
        "videoId": "hthQ1WDtXs8",
        "title": "AutoCAD Complete Course for Beginners (3+ Hours)",
        "provider": "AutoCAD Guide",
        "tag": "Fast Track",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=hthQ1WDtXs8"
      },
      {
        "id": "civil-bim-nptel-105105166",
        "platform": "NPTEL",
        "title": "Structural Analysis-I",
        "provider": "IIT Kharagpur",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/105105166"
      },
      {
        "platform": "Coursera",
        "title": "Construction Management Specialization",
        "provider": "Columbia University",
        "cost": "Free Audit / Paid Cert",
        "url": "https://www.coursera.org/specializations/construction-management"
      }
    ]
  },
  {
    "id": "product-finance-analytics",
    "title": "Business Analytics, Product & Finance Launchpad",
    "branches": [
      "biz",
      "cse",
      "it",
      "aids"
    ],
    "years": [
      "year2",
      "year3",
      "year4",
      "fresher"
    ],
    "level": "Beginner → Job-Ready",
    "duration": "8 Weeks",
    "summary": "SQL, Excel, Power BI dashboards, financial modeling, product thinking, and analyst interview prep.",
    "resources": [
      {
        "id": "product-finance-analytics-yt-PSNXoAs2FtQ",
        "platform": "YouTube",
        "videoId": "PSNXoAs2FtQ",
        "title": "Data Analyst Bootcamp (SQL, Tableau, Power BI, Python, Excel)",
        "provider": "freeCodeCamp / Alex The Analyst",
        "tag": "Full Bootcamp",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=PSNXoAs2FtQ"
      },
      {
        "id": "product-finance-analytics-yt-cnjhHZNJEDk",
        "platform": "YouTube",
        "videoId": "cnjhHZNJEDk",
        "title": "2026 Free Data Analyst Bootcamp (24+ Hours)",
        "provider": "Alex The Analyst",
        "tag": "Complete Track",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=cnjhHZNJEDk"
      },
      {
        "id": "product-finance-analytics-yt-wQQR60KtnFY",
        "platform": "YouTube",
        "videoId": "wQQR60KtnFY",
        "title": "Ultimate Data Analyst Bootcamp + Portfolio Projects",
        "provider": "Alex The Analyst",
        "tag": "Project-Based",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=wQQR60KtnFY"
      },
      {
        "id": "product-finance-analytics-nptel-106106361",
        "platform": "NPTEL",
        "title": "Business Intelligence & Analytics",
        "provider": "IIT Madras",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/106106361"
      },
      {
        "platform": "Coursera",
        "title": "Google Data Analytics Professional Certificate",
        "provider": "Google on Coursera",
        "cost": "Free Audit / Paid Cert",
        "url": "https://www.coursera.org/professional-certificates/google-data-analytics"
      },
      {
        "platform": "Khan Academy",
        "title": "Finance, Capital Markets & Statistics",
        "provider": "Khan Academy",
        "cost": "Free",
        "url": "https://www.khanacademy.org/economics-finance-domain/core-finance"
      }
    ]
  }
];
