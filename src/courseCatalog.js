// src/courseCatalog.js — Curated 16-Course Catalog with Verified Direct YouTube & NPTEL Course Links

export const BRANCHES = [
  {
    "id": "cse",
    "label": "Computer Science (CSE)",
    "icon": ""
  },
  {
    "id": "it",
    "label": "Information Technology (IT)",
    "icon": ""
  },
  {
    "id": "aids",
    "label": "AI & Data Science",
    "icon": ""
  },
  {
    "id": "ece",
    "label": "Electronics & Comm. (ECE)",
    "icon": ""
  },
  {
    "id": "eee",
    "label": "Electrical (EEE)",
    "icon": ""
  },
  {
    "id": "mech",
    "label": "Mechanical Engineering",
    "icon": ""
  },
  {
    "id": "civil",
    "label": "Civil Engineering",
    "icon": ""
  },
  {
    "id": "biz",
    "label": "BBA / MBA / Finance",
    "icon": ""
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
        "url": "https://www.youtube.com/watch?v=KJgsSFOSQv0",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "c-programming-yt-xND0t1pr3KY",
        "platform": "YouTube",
        "videoId": "xND0t1pr3KY",
        "title": "C Programming Full Course (2025 Edition)",
        "provider": "Bro Code",
        "tag": "Beginner Friendly",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=xND0t1pr3KY",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "c-programming-yt-87SH2Cn0s9A",
        "platform": "YouTube",
        "videoId": "87SH2Cn0s9A",
        "title": "C Programming Complete 4-Hour Course",
        "provider": "Bro Code",
        "tag": "Hands-On",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=87SH2Cn0s9A",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "c-programming-nptel-106105171",
        "platform": "NPTEL",
        "title": "Problem Solving through Programming in C",
        "provider": "IIT Kharagpur",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/106105171",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "platform": "edX",
        "title": "CS50's Introduction to Computer Science (C Track)",
        "provider": "Harvard University",
        "cost": "Free Audit",
        "url": "https://cs50.harvard.edu/x/",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "platform": "Coursera",
        "title": "C for Everyone: Programming Fundamentals",
        "provider": "UC Santa Cruz",
        "cost": "Free Audit",
        "url": "https://www.coursera.org/learn/c-for-everyone",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "c-paid-cert",
        "platform": "Coursera",
        "title": "C Programming with Linux Professional Certificate",
        "provider": "Dartmouth College & Institut Mines-Télécom",
        "cost": "Paid · Optional",
        "url": "https://www.coursera.org/specializations/c-programming-linux",
        "pricingTier": "paid",
        "optional": true,
        "careerRecommended": true
      }
    ],
    "referenceMaterials": [
      {
        "id": "ref-c-1",
        "title": "C Language Standard Reference",
        "source": "cppreference.com",
        "type": "Official Docs",
        "url": "https://en.cppreference.com/w/c",
        "description": "Authoritative C syntax, pointers, memory model, and standard library reference."
      },
      {
        "id": "ref-c-2",
        "title": "MIT 6.087 Practical Programming in C",
        "source": "MIT OpenCourseWare",
        "type": "Lecture Notes",
        "url": "https://ocw.mit.edu/courses/6-087-practical-programming-in-c-january-iap-2010/",
        "description": "Complete MIT lecture slides, assignments, and pointer/memory debugging labs."
      },
      {
        "id": "ref-c-3",
        "title": "DevDocs — C Documentation",
        "source": "DevDocs.io",
        "type": "Cheat Sheet",
        "url": "https://devdocs.io/c/",
        "description": "Instant searchable offline-friendly C header and function signatures."
      },
      {
        "id": "ref-c-4",
        "title": "CS Roadmap — Foundations",
        "source": "roadmap.sh",
        "type": "Roadmap & Guide",
        "url": "https://roadmap.sh/computer-science",
        "description": "Visual progression from C memory fundamentals to systems engineering."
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
        "url": "https://www.youtube.com/watch?v=RBSGKlAvoiM",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "data-structures-yt-CBYHwZcbD-s",
        "platform": "YouTube",
        "videoId": "CBYHwZcbD-s",
        "title": "Data Structures and Algorithms Full Course",
        "provider": "Bro Code",
        "tag": "Visual Guide",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=CBYHwZcbD-s",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "data-structures-yt-eAN5rFF53dA",
        "platform": "YouTube",
        "videoId": "eAN5rFF53dA",
        "title": "Recursion Explained from Scratch (A2Z DSA Sheet)",
        "provider": "takeUforward (Striver)",
        "tag": "Interview Prep",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=eAN5rFF53dA",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "data-structures-nptel-106106127",
        "platform": "NPTEL",
        "title": "Programming, Data Structures and Algorithms using C",
        "provider": "IIT Madras",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/106106127",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "platform": "Coursera",
        "title": "Algorithms, Part I & II",
        "provider": "Princeton University",
        "cost": "Free Audit",
        "url": "https://www.coursera.org/learn/algorithms-part1",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "dsa-paid-cert",
        "platform": "Coursera",
        "title": "Data Structures & Algorithms Specialization (Verified Certificate)",
        "provider": "UC San Diego",
        "cost": "Paid · Optional",
        "url": "https://www.coursera.org/specializations/data-structures-algorithms",
        "pricingTier": "paid",
        "optional": true,
        "careerRecommended": true
      }
    ],
    "referenceMaterials": [
      {
        "id": "ref-dsa-1",
        "title": "MIT 6.006 Introduction to Algorithms",
        "source": "MIT OpenCourseWare",
        "type": "Lecture Notes",
        "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
        "description": "Full lecture notes covering trees, graphs, hashing, and dynamic programming."
      },
      {
        "id": "ref-dsa-2",
        "title": "Data Structures & Algorithms Roadmap",
        "source": "roadmap.sh",
        "type": "Roadmap & Guide",
        "url": "https://roadmap.sh/datastructures-and-algorithms",
        "description": "Step-by-step skill map for complexity analysis and interview patterns."
      },
      {
        "id": "ref-dsa-3",
        "title": "MIT 6.042J Mathematics for CS",
        "source": "MIT OpenCourseWare",
        "type": "Open Textbook",
        "url": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
        "description": "Discrete math, recurrences, graphs, and proofs behind algorithm analysis."
      },
      {
        "id": "ref-dsa-4",
        "title": "NPTEL DSA Reference Portal",
        "source": "IIT Madras / NPTEL",
        "type": "Lecture Notes",
        "url": "https://nptel.ac.in/courses/106106127",
        "description": "Accredited IIT lecture notes and problem sets in C and algorithms."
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
        "url": "https://www.youtube.com/watch?v=K5KVEU3aaeQ",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "python-core-yt-_uQrJ0TkZlc",
        "platform": "YouTube",
        "videoId": "_uQrJ0TkZlc",
        "title": "Python Complete 6-Hour Bootcamp",
        "provider": "Programming with Mosh",
        "tag": "Project-Based",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=_uQrJ0TkZlc",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "python-core-nptel-106106182",
        "platform": "NPTEL",
        "title": "The Joy of Computing using Python",
        "provider": "IIT Ropar",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/106106182",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "platform": "edX",
        "title": "CS50's Introduction to Programming with Python",
        "provider": "Harvard University",
        "cost": "Free Audit",
        "url": "https://cs50.harvard.edu/python/",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "platform": "Coursera",
        "title": "Python for Everybody Specialization",
        "provider": "University of Michigan",
        "cost": "Free Audit",
        "url": "https://www.coursera.org/specializations/python",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "platform": "freeCodeCamp",
        "title": "Scientific Computing with Python",
        "provider": "freeCodeCamp.org",
        "cost": "Free + Certificate",
        "url": "https://www.freecodecamp.org/learn/scientific-computing-with-python/",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "python-paid-cert",
        "platform": "Coursera",
        "title": "Google IT Automation with Python Professional Certificate",
        "provider": "Google Career Certificates",
        "cost": "Paid · Optional",
        "url": "https://www.coursera.org/professional-certificates/google-it-automation",
        "pricingTier": "paid",
        "optional": true,
        "careerRecommended": true
      }
    ],
    "referenceMaterials": [
      {
        "id": "ref-py-1",
        "title": "Official Python 3 Tutorial",
        "source": "python.org",
        "type": "Official Docs",
        "url": "https://docs.python.org/3/tutorial/",
        "description": "First-party guide covering data structures, modules, OOP, and exceptions."
      },
      {
        "id": "ref-py-2",
        "title": "Python Developer Roadmap",
        "source": "roadmap.sh",
        "type": "Roadmap & Guide",
        "url": "https://roadmap.sh/python",
        "description": "Structured path from Python syntax to APIs, testing, and automation."
      },
      {
        "id": "ref-py-3",
        "title": "MIT 6.0001 Intro to CS & Python",
        "source": "MIT OpenCourseWare",
        "type": "Lecture Notes",
        "url": "https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/",
        "description": "Open MIT slides, problem sets, and algorithmic thinking notebooks."
      },
      {
        "id": "ref-py-4",
        "title": "OpenStax Introduction to Python",
        "source": "OpenStax",
        "type": "Open Textbook",
        "url": "https://openstax.org/subjects/computer-science",
        "description": "Peer-reviewed open-access computer science and Python textbooks."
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
        "url": "https://www.youtube.com/watch?v=xk4_1vDrzzo",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "java-oop-yt-Q0feA6qkSbM",
        "platform": "YouTube",
        "videoId": "Q0feA6qkSbM",
        "title": "Complete Java Course for Beginners (5 Hours)",
        "provider": "Java Tutorial Series",
        "tag": "Fast Track",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=Q0feA6qkSbM",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "java-oop-nptel-106105191",
        "platform": "NPTEL",
        "title": "Programming in Java",
        "provider": "IIT Kharagpur",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/106105191",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "platform": "Coursera",
        "title": "Java Programming and Software Engineering Fundamentals",
        "provider": "Duke University",
        "cost": "Free Audit",
        "url": "https://www.coursera.org/specializations/java-programming",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "platform": "Docs",
        "title": "Dev.java Official Learning Path",
        "provider": "Oracle Java",
        "cost": "Free",
        "url": "https://dev.java/learn/",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "java-paid-cert",
        "platform": "Coursera",
        "title": "Object-Oriented Java Programming Specialization (Verified)",
        "provider": "UC San Diego",
        "cost": "Paid · Optional",
        "url": "https://www.coursera.org/specializations/object-oriented-programming",
        "pricingTier": "paid",
        "optional": true,
        "careerRecommended": true
      }
    ],
    "referenceMaterials": [
      {
        "id": "ref-java-1",
        "title": "Official Java Tutorials & OOP Concepts",
        "source": "Oracle Docs",
        "type": "Official Docs",
        "url": "https://docs.oracle.com/javase/tutorial/",
        "description": "Canonical documentation for classes, inheritance, generics, and collections."
      },
      {
        "id": "ref-java-2",
        "title": "Java Developer Roadmap",
        "source": "roadmap.sh",
        "type": "Roadmap & Guide",
        "url": "https://roadmap.sh/java",
        "description": "Modern backend engineering path covering JVM, Spring, and testing."
      },
      {
        "id": "ref-java-3",
        "title": "DevDocs — OpenJDK API Reference",
        "source": "DevDocs.io",
        "type": "Cheat Sheet",
        "url": "https://devdocs.io/openjdk/",
        "description": "Fast searchable lookup for Java Collections, Streams, and concurrency APIs."
      },
      {
        "id": "ref-java-4",
        "title": "NPTEL Programming in Java Notes",
        "source": "IIT Kharagpur / NPTEL",
        "type": "Lecture Notes",
        "url": "https://nptel.ac.in/courses/106105191",
        "description": "University-aligned IIT lecture transcripts covering OOP and multithreading."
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
        "url": "https://www.youtube.com/watch?v=-TkoO8Z07hI",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "cpp-stl-yt-vLnPwxZdW4Y",
        "platform": "YouTube",
        "videoId": "vLnPwxZdW4Y",
        "title": "C++ Tutorial for Beginners — Full Course",
        "provider": "freeCodeCamp.org",
        "tag": "Beginner Friendly",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=vLnPwxZdW4Y",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "cpp-stl-yt-ZzaPdXTrSb8",
        "platform": "YouTube",
        "videoId": "ZzaPdXTrSb8",
        "title": "Learn C++ in 1 Hour",
        "provider": "Programming with Mosh",
        "tag": "Crash Course",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=ZzaPdXTrSb8",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "cpp-stl-nptel-106105234",
        "platform": "NPTEL",
        "title": "Programming in Modern C++",
        "provider": "IIT Kharagpur",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/106105234",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "platform": "Docs",
        "title": "LearnCpp.com — Modern C++ Guide",
        "provider": "LearnCpp",
        "cost": "Free",
        "url": "https://www.learncpp.com/",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "platform": "Coursera",
        "title": "C++ For C Programmers, Part A",
        "provider": "UC Santa Cruz",
        "cost": "Free Audit",
        "url": "https://www.coursera.org/learn/c-plus-plus-a",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "cpp-paid-cert",
        "platform": "Coursera",
        "title": "Coding for Everyone: C and C++ Specialization (Verified)",
        "provider": "UC Santa Cruz",
        "cost": "Paid · Optional",
        "url": "https://www.coursera.org/specializations/coding-for-everyone",
        "pricingTier": "paid",
        "optional": true,
        "careerRecommended": true
      }
    ],
    "referenceMaterials": [
      {
        "id": "ref-cpp-1",
        "title": "Modern C++ & STL Reference",
        "source": "cppreference.com",
        "type": "Official Docs",
        "url": "https://en.cppreference.com/w/cpp",
        "description": "Complete reference for C++17/20, containers, iterators, and smart pointers."
      },
      {
        "id": "ref-cpp-2",
        "title": "C++ Developer Roadmap",
        "source": "roadmap.sh",
        "type": "Roadmap & Guide",
        "url": "https://roadmap.sh/cpp",
        "description": "Visual roadmap for memory management, STL, templates, and build systems."
      },
      {
        "id": "ref-cpp-3",
        "title": "DevDocs — C++ Reference",
        "source": "DevDocs.io",
        "type": "Cheat Sheet",
        "url": "https://devdocs.io/cpp/",
        "description": "Rapid searchable syntax and STL algorithm complexity lookup."
      },
      {
        "id": "ref-cpp-4",
        "title": "NPTEL Programming in Modern C++",
        "source": "IIT Kharagpur / NPTEL",
        "type": "Lecture Notes",
        "url": "https://nptel.ac.in/courses/106105234",
        "description": "Open IIT lecture material on RAII, move semantics, and templates."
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
        "url": "https://www.youtube.com/watch?v=dl00fOOYLOM",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "dbms-sql-yt-HXV3zeQKqGY",
        "platform": "YouTube",
        "videoId": "HXV3zeQKqGY",
        "title": "SQL Tutorial — Full Database Course",
        "provider": "freeCodeCamp.org",
        "tag": "Full Course",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=HXV3zeQKqGY",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "dbms-sql-yt-7S_tz1z_5bA",
        "platform": "YouTube",
        "videoId": "7S_tz1z_5bA",
        "title": "SQL Course for Beginners (MySQL)",
        "provider": "Programming with Mosh",
        "tag": "Hands-On",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=7S_tz1z_5bA",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "dbms-sql-nptel-106105175",
        "platform": "NPTEL",
        "title": "Data Base Management System",
        "provider": "IIT Kharagpur",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/106105175",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "platform": "freeCodeCamp",
        "title": "Relational Database Curriculum",
        "provider": "freeCodeCamp.org",
        "cost": "Free + Certificate",
        "url": "https://www.freecodecamp.org/learn/relational-database/",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "platform": "Docs",
        "title": "SQLBolt Interactive SQL Lessons",
        "provider": "SQLBolt",
        "cost": "Free",
        "url": "https://sqlbolt.com/",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "dbms-paid-cert",
        "platform": "Coursera",
        "title": "Meta Database Engineer Professional Certificate",
        "provider": "Meta",
        "cost": "Paid · Optional",
        "url": "https://www.coursera.org/professional-certificates/meta-database-engineer",
        "pricingTier": "paid",
        "optional": true,
        "careerRecommended": true
      }
    ],
    "referenceMaterials": [
      {
        "id": "ref-sql-1",
        "title": "SQLBolt Interactive SQL Lessons",
        "source": "sqlbolt.com",
        "type": "Cheat Sheet",
        "url": "https://sqlbolt.com/",
        "description": "Interactive browser exercises for SELECT, JOIN, GROUP BY, and subqueries."
      },
      {
        "id": "ref-sql-2",
        "title": "SQL Developer Roadmap",
        "source": "roadmap.sh",
        "type": "Roadmap & Guide",
        "url": "https://roadmap.sh/sql",
        "description": "Structured study map for indexing, transactions, normalization, and tuning."
      },
      {
        "id": "ref-sql-3",
        "title": "PostgreSQL Official Documentation",
        "source": "postgresql.org",
        "type": "Official Docs",
        "url": "https://www.postgresql.org/docs/current/tutorial.html",
        "description": "Production-grade relational database tutorial covering ACID and query plans."
      },
      {
        "id": "ref-sql-4",
        "title": "NPTEL Database Management Notes",
        "source": "IIT Kharagpur / NPTEL",
        "type": "Lecture Notes",
        "url": "https://nptel.ac.in/courses/106105175",
        "description": "IIT notes covering ER diagrams, B+ trees, normal forms, and concurrency."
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
        "url": "https://www.youtube.com/watch?v=vBURTt97EkA",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "os-cn-yt-IPvYjXCsTg8",
        "platform": "YouTube",
        "videoId": "IPvYjXCsTg8",
        "title": "Computer Networking Full Course (OSI & TCP/IP)",
        "provider": "Kunal Kushwaha",
        "tag": "Deep Dive",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=IPvYjXCsTg8",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "os-cn-yt-uTca_LFra94",
        "platform": "YouTube",
        "videoId": "uTca_LFra94",
        "title": "Computer Networks Full Course in 1 Hour",
        "provider": "Shivansh Vasu",
        "tag": "Exam Revision",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=uTca_LFra94",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "os-cn-nptel-106105214",
        "platform": "NPTEL",
        "title": "Operating System Fundamentals",
        "provider": "IIT Kharagpur",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/106105214",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "os-cn-nptel-106105183",
        "platform": "NPTEL",
        "title": "Computer Networks and Internet Protocol",
        "provider": "IIT Kharagpur",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/106105183",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "platform": "Docs",
        "title": "Cisco Networking Academy — Networking Basics",
        "provider": "Cisco NetAcad",
        "cost": "Free",
        "url": "https://www.netacad.com/",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "oscn-paid-cert",
        "platform": "Coursera",
        "title": "The Bits and Bytes of Computer Networking (Google Certificate)",
        "provider": "Google",
        "cost": "Paid · Optional",
        "url": "https://www.coursera.org/learn/computer-networking",
        "pricingTier": "paid",
        "optional": true,
        "careerRecommended": true
      }
    ],
    "referenceMaterials": [
      {
        "id": "ref-os-1",
        "title": "Computer Science Core Roadmap",
        "source": "roadmap.sh",
        "type": "Roadmap & Guide",
        "url": "https://roadmap.sh/computer-science",
        "description": "Complete map of processes, threads, scheduling, TCP/IP, and DNS."
      },
      {
        "id": "ref-os-2",
        "title": "NPTEL Operating System Fundamentals",
        "source": "IIT Kharagpur / NPTEL",
        "type": "Lecture Notes",
        "url": "https://nptel.ac.in/courses/106105214",
        "description": "Lecture notes covering deadlocks, paging, virtual memory, and filesystems."
      },
      {
        "id": "ref-os-3",
        "title": "NPTEL Computer Networks & IP",
        "source": "IIT Kharagpur / NPTEL",
        "type": "Lecture Notes",
        "url": "https://nptel.ac.in/courses/106105183",
        "description": "OSI/TCP-IP protocol stack, routing algorithms, congestion control, and sockets."
      },
      {
        "id": "ref-os-4",
        "title": "MDN HTTP & Web Networking Guide",
        "source": "MDN Web Docs",
        "type": "Official Docs",
        "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP",
        "description": "Crisp reference on HTTP/1.1–3, TLS, headers, cookies, and caching."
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
        "url": "https://www.youtube.com/watch?v=nu_pCVPKzTk",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "fullstack-web-yt-TtPXvEcE11E",
        "platform": "YouTube",
        "videoId": "TtPXvEcE11E",
        "title": "React Tutorial Full Course — Beginner to Pro",
        "provider": "SuperSimpleDev",
        "tag": "Modern React",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=TtPXvEcE11E",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "fullstack-web-yt-CgkZ7MvWUAA",
        "platform": "YouTube",
        "videoId": "CgkZ7MvWUAA",
        "title": "React Full Course for Free",
        "provider": "Bro Code",
        "tag": "Hands-On",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=CgkZ7MvWUAA",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "platform": "freeCodeCamp",
        "title": "Full-Stack Web Development Curriculum",
        "provider": "freeCodeCamp.org",
        "cost": "Free + Certificate",
        "url": "https://www.freecodecamp.org/learn/",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "platform": "Coursera",
        "title": "Meta Front-End & Back-End Developer Certificates",
        "provider": "Meta on Coursera",
        "cost": "Free Audit / Paid Cert",
        "url": "https://www.coursera.org/professional-certificates/meta-front-end-developer",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "platform": "Docs",
        "title": "MDN Web Docs & Full-Stack Roadmap",
        "provider": "Mozilla / roadmap.sh",
        "cost": "Free",
        "url": "https://roadmap.sh/full-stack",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "web-paid-cert",
        "platform": "Coursera",
        "title": "Meta Full-Stack / Front-End Developer Professional Certificate",
        "provider": "Meta",
        "cost": "Paid · Optional",
        "url": "https://www.coursera.org/professional-certificates/meta-front-end-developer",
        "pricingTier": "paid",
        "optional": true,
        "careerRecommended": true
      }
    ],
    "referenceMaterials": [
      {
        "id": "ref-web-1",
        "title": "MDN Learn Web Development",
        "source": "MDN Web Docs",
        "type": "Official Docs",
        "url": "https://developer.mozilla.org/en-US/docs/Learn",
        "description": "Gold-standard open curriculum for HTML, CSS, JavaScript, and Web APIs."
      },
      {
        "id": "ref-web-2",
        "title": "The Modern JavaScript Tutorial",
        "source": "javascript.info",
        "type": "Open Textbook",
        "url": "https://javascript.info/",
        "description": "Deep open book covering closures, async/await, DOM, and browser internals."
      },
      {
        "id": "ref-web-3",
        "title": "Full-Stack Developer Roadmap",
        "source": "roadmap.sh",
        "type": "Roadmap & Guide",
        "url": "https://roadmap.sh/full-stack",
        "description": "End-to-end engineering map from frontend frameworks to REST APIs & deploy."
      },
      {
        "id": "ref-web-4",
        "title": "Frontend Developer Roadmap",
        "source": "roadmap.sh",
        "type": "Roadmap & Guide",
        "url": "https://roadmap.sh/frontend",
        "description": "Visual progression for accessibility, state management, and performance."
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
        "url": "https://www.youtube.com/watch?v=i_LwzRVP7bg",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "ai-ml-systems-yt-NWONeJKn6kc",
        "platform": "YouTube",
        "videoId": "NWONeJKn6kc",
        "title": "Machine Learning Course for Beginners",
        "provider": "freeCodeCamp.org",
        "tag": "Theory + Code",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=NWONeJKn6kc",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "ai-ml-systems-yt-VMj-3S1tku0",
        "platform": "YouTube",
        "videoId": "VMj-3S1tku0",
        "title": "Neural Networks: Zero to Hero (micrograd)",
        "provider": "Andrej Karpathy",
        "tag": "Deep Dive",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=VMj-3S1tku0",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "ai-ml-systems-nptel-106106139",
        "platform": "NPTEL",
        "title": "Introduction to Machine Learning",
        "provider": "IIT Madras",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/106106139",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "platform": "Coursera",
        "title": "Machine Learning Specialization",
        "provider": "Andrew Ng · DeepLearning.AI & Stanford",
        "cost": "Free Audit / Paid Cert",
        "url": "https://www.coursera.org/specializations/machine-learning-introduction",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "platform": "freeCodeCamp",
        "title": "Machine Learning with Python",
        "provider": "freeCodeCamp.org",
        "cost": "Free + Certificate",
        "url": "https://www.freecodecamp.org/learn/machine-learning-with-python/",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "aiml-paid-cert",
        "platform": "Coursera",
        "title": "Deep Learning Specialization (Verified Certificate)",
        "provider": "DeepLearning.AI (Andrew Ng)",
        "cost": "Paid · Optional",
        "url": "https://www.coursera.org/specializations/deep-learning",
        "pricingTier": "paid",
        "optional": true,
        "careerRecommended": true
      }
    ],
    "referenceMaterials": [
      {
        "id": "ref-ai-1",
        "title": "MIT 6.0001 Computational Thinking",
        "source": "MIT OpenCourseWare",
        "type": "Lecture Notes",
        "url": "https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/",
        "description": "Foundational Python and modeling concepts powering ML pipelines."
      },
      {
        "id": "ref-ai-2",
        "title": "AI & Data Scientist Roadmap",
        "source": "roadmap.sh",
        "type": "Roadmap & Guide",
        "url": "https://roadmap.sh/ai-data-scientist",
        "description": "Complete guide spanning linear algebra, statistics, ML, and MLOps."
      },
      {
        "id": "ref-ai-3",
        "title": "NPTEL Introduction to Machine Learning",
        "source": "IIT Madras / NPTEL",
        "type": "Lecture Notes",
        "url": "https://nptel.ac.in/courses/106106139",
        "description": "IIT lecture notes on regression, SVMs, ensembles, and neural networks."
      },
      {
        "id": "ref-ai-4",
        "title": "OpenStax Data Science & Stats",
        "source": "OpenStax",
        "type": "Open Textbook",
        "url": "https://openstax.org/subjects/computer-science",
        "description": "Peer-reviewed open textbooks on probability, statistics, and computing."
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
        "url": "https://www.youtube.com/watch?v=ug8W0sFiVJo",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "cybersecurity-yt-3Kq1MIfTWCE",
        "platform": "YouTube",
        "videoId": "3Kq1MIfTWCE",
        "title": "Network Penetration Testing for Beginners",
        "provider": "freeCodeCamp / The Cyber Mentor",
        "tag": "Lab Focused",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=3Kq1MIfTWCE",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "cybersecurity-nptel-106105217",
        "platform": "NPTEL",
        "title": "Ethical Hacking",
        "provider": "IIT Kharagpur",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/106105217",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "platform": "Coursera",
        "title": "Google Cybersecurity Professional Certificate",
        "provider": "Google on Coursera",
        "cost": "Free Audit / Paid Cert",
        "url": "https://www.coursera.org/professional-certificates/google-cybersecurity",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "platform": "Docs",
        "title": "Cyber Security Interactive Roadmap",
        "provider": "roadmap.sh / Cisco NetAcad",
        "cost": "Free",
        "url": "https://roadmap.sh/cyber-security",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "cyber-paid-cert",
        "platform": "Coursera",
        "title": "Google Cybersecurity Professional Certificate",
        "provider": "Google Career Certificates",
        "cost": "Paid · Optional",
        "url": "https://www.coursera.org/professional-certificates/google-cybersecurity",
        "pricingTier": "paid",
        "optional": true,
        "careerRecommended": true
      }
    ],
    "referenceMaterials": [
      {
        "id": "ref-sec-1",
        "title": "Cyber Security Roadmap",
        "source": "roadmap.sh",
        "type": "Roadmap & Guide",
        "url": "https://roadmap.sh/cyber-security",
        "description": "Structured study map covering networks, threats, pentesting, and defense."
      },
      {
        "id": "ref-sec-2",
        "title": "OWASP Top 10 Web Security Risks",
        "source": "OWASP Foundation",
        "type": "Official Docs",
        "url": "https://owasp.org/www-project-top-ten/",
        "description": "Industry-standard breakdown of XSS, SQLi, CSRF, auth flaws, and mitigations."
      },
      {
        "id": "ref-sec-3",
        "title": "NPTEL Ethical Hacking Notes",
        "source": "IIT Kharagpur / NPTEL",
        "type": "Lecture Notes",
        "url": "https://nptel.ac.in/courses/106105217",
        "description": "IIT curriculum covering reconnaissance, cryptography, and secure systems."
      },
      {
        "id": "ref-sec-4",
        "title": "MDN Web Security Reference",
        "source": "MDN Web Docs",
        "type": "Official Docs",
        "url": "https://developer.mozilla.org/en-US/docs/Web/Security",
        "description": "Reference for CSP, CORS, HTTPS/TLS, SameSite cookies, and browser defenses."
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
        "url": "https://www.youtube.com/watch?v=VTSGKL_hRw0",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "cloud-devops-placement-yt-m8Icp_Cid5o",
        "platform": "YouTube",
        "videoId": "m8Icp_Cid5o",
        "title": "System Design for Beginners Course",
        "provider": "freeCodeCamp.org",
        "tag": "Interview Prep",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=m8Icp_Cid5o",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "cloud-devops-placement-yt-RwIhQg7Gxz0",
        "platform": "YouTube",
        "videoId": "RwIhQg7Gxz0",
        "title": "DevOps Full Course Tutorial for Beginners",
        "provider": "Simplilearn",
        "tag": "Complete Guide",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=RwIhQg7Gxz0",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "cloud-devops-placement-nptel-106105223",
        "platform": "NPTEL",
        "title": "Google Cloud Computing Foundations",
        "provider": "IIT Kharagpur",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/106105223",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "platform": "Coursera",
        "title": "Google Cloud Computing Foundations",
        "provider": "Google Cloud",
        "cost": "Free Audit / Paid Cert",
        "url": "https://www.coursera.org/googlecloud",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "platform": "Docs",
        "title": "DevOps & Backend Engineering Interactive Roadmaps",
        "provider": "roadmap.sh",
        "cost": "Free",
        "url": "https://roadmap.sh/devops",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "cloud-paid-cert",
        "platform": "Coursera",
        "title": "AWS Cloud Solutions Architect Professional Certificate",
        "provider": "Amazon Web Services (AWS)",
        "cost": "Paid · Optional",
        "url": "https://www.coursera.org/professional-certificates/aws-cloud-solutions-architect",
        "pricingTier": "paid",
        "optional": true,
        "careerRecommended": true
      }
    ],
    "referenceMaterials": [
      {
        "id": "ref-cloud-1",
        "title": "DevOps Engineer Roadmap",
        "source": "roadmap.sh",
        "type": "Roadmap & Guide",
        "url": "https://roadmap.sh/devops",
        "description": "Visual guide for Linux, Docker, CI/CD, Kubernetes, and cloud infra."
      },
      {
        "id": "ref-cloud-2",
        "title": "DevDocs — Docker & Linux Reference",
        "source": "DevDocs.io",
        "type": "Cheat Sheet",
        "url": "https://devdocs.io/docker/",
        "description": "Searchable CLI flags, Dockerfile directives, and Compose syntax."
      },
      {
        "id": "ref-cloud-3",
        "title": "NPTEL Google Cloud Foundations",
        "source": "IIT Kharagpur / NPTEL",
        "type": "Lecture Notes",
        "url": "https://nptel.ac.in/courses/106105223",
        "description": "Open IIT material covering IAM, VPC networking, compute, and containers."
      },
      {
        "id": "ref-cloud-4",
        "title": "System Design & Placement Roadmap",
        "source": "roadmap.sh",
        "type": "Roadmap & Guide",
        "url": "https://roadmap.sh/system-design",
        "description": "Caching, load balancing, queues, and scaling patterns for interviews."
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
        "url": "https://www.youtube.com/watch?v=WqWldGvZdNw",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "ui-ux-design-yt-jQ1sfKIl50E",
        "platform": "YouTube",
        "videoId": "jQ1sfKIl50E",
        "title": "Figma Tutorial for Beginners (Crash Course)",
        "provider": "Flux Academy",
        "tag": "Crash Course",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=jQ1sfKIl50E",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "platform": "Coursera",
        "title": "Google UX Design Professional Certificate",
        "provider": "Google on Coursera",
        "cost": "Free Audit / Paid Cert",
        "url": "https://www.coursera.org/professional-certificates/google-ux-design",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "platform": "Docs",
        "title": "UX Design Roadmap & Design Systems Guide",
        "provider": "roadmap.sh",
        "cost": "Free",
        "url": "https://roadmap.sh/ux-design",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "ux-paid-cert",
        "platform": "Coursera",
        "title": "Google UX Design Professional Certificate",
        "provider": "Google Career Certificates",
        "cost": "Paid · Optional",
        "url": "https://www.coursera.org/professional-certificates/google-ux-design",
        "pricingTier": "paid",
        "optional": true,
        "careerRecommended": true
      }
    ],
    "referenceMaterials": [
      {
        "id": "ref-ux-1",
        "title": "UX Design Roadmap",
        "source": "roadmap.sh",
        "type": "Roadmap & Guide",
        "url": "https://roadmap.sh/ux-design",
        "description": "Clear guide across user research, wireframing, accessibility, and testing."
      },
      {
        "id": "ref-ux-2",
        "title": "MDN Accessibility (a11y) Handbook",
        "source": "MDN Web Docs",
        "type": "Official Docs",
        "url": "https://developer.mozilla.org/en-US/docs/Web/Accessibility",
        "description": "Open reference on WCAG contrast, semantics, ARIA, and keyboard focus."
      },
      {
        "id": "ref-ux-3",
        "title": "Frontend & Design Systems Guide",
        "source": "roadmap.sh",
        "type": "Roadmap & Guide",
        "url": "https://roadmap.sh/design-system",
        "description": "Tokens, typography scales, component states, and documentation best practices."
      },
      {
        "id": "ref-ux-4",
        "title": "MDN CSS Layout & Responsive Guide",
        "source": "MDN Web Docs",
        "type": "Cheat Sheet",
        "url": "https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout",
        "description": "Reference for Flexbox, Grid, container queries, and fluid spacing."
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
        "url": "https://www.youtube.com/watch?v=zJ-LqeX_fLU",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "embedded-vlsi-yt-DPqiIzK97K0",
        "platform": "YouTube",
        "videoId": "DPqiIzK97K0",
        "title": "Arduino Course for Everybody",
        "provider": "freeCodeCamp.org",
        "tag": "Hands-On",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=DPqiIzK97K0",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "embedded-vlsi-yt-2xXErGeeb_Q",
        "platform": "YouTube",
        "videoId": "2xXErGeeb_Q",
        "title": "Introduction to Digital Electronics",
        "provider": "Neso Academy",
        "tag": "Core Theory",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=2xXErGeeb_Q",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "embedded-vlsi-nptel-106105159",
        "platform": "NPTEL",
        "title": "Embedded Systems Design",
        "provider": "IIT Kharagpur",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/106105159",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "platform": "Coursera",
        "title": "Introduction to Embedded Systems Software",
        "provider": "University of Colorado Boulder",
        "cost": "Free Audit / Paid Cert",
        "url": "https://www.coursera.org/learn/introduction-embedded-systems",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "vlsi-paid-cert",
        "platform": "Coursera",
        "title": "Introduction to Embedded Systems Software & Development",
        "provider": "University of Colorado Boulder",
        "cost": "Paid · Optional",
        "url": "https://www.coursera.org/specializations/embedded-systems",
        "pricingTier": "paid",
        "optional": true,
        "careerRecommended": true
      }
    ],
    "referenceMaterials": [
      {
        "id": "ref-vlsi-1",
        "title": "All About Circuits Open Textbook",
        "source": "allaboutcircuits.com",
        "type": "Open Textbook",
        "url": "https://www.allaboutcircuits.com/textbook/",
        "description": "Multi-volume open textbook on DC/AC, semiconductors, digital logic, and ops."
      },
      {
        "id": "ref-vlsi-2",
        "title": "Electronics Tutorials Library",
        "source": "electronics-tutorials.ws",
        "type": "Cheat Sheet",
        "url": "https://www.electronics-tutorials.ws/",
        "description": "Concise visual guides for transistors, timers, flip-flops, and filters."
      },
      {
        "id": "ref-vlsi-3",
        "title": "MIT 6.002 Circuits & Electronics",
        "source": "MIT OpenCourseWare",
        "type": "Lecture Notes",
        "url": "https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/",
        "description": "Open MIT lecture notes and labs on circuit abstraction and MOSFET logic."
      },
      {
        "id": "ref-vlsi-4",
        "title": "NPTEL Embedded Systems Design",
        "source": "IIT Kharagpur / NPTEL",
        "type": "Lecture Notes",
        "url": "https://nptel.ac.in/courses/106105159",
        "description": "Microcontrollers, RTOS, timers, interrupts, and hardware interfacing."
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
        "url": "https://www.youtube.com/watch?v=9acHdJLdDa8",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "cad-ev-mech-yt-gKGP1iFhd1s",
        "platform": "YouTube",
        "videoId": "gKGP1iFhd1s",
        "title": "Fusion 360 Complete Tutorial — Beginner to Expert",
        "provider": "CAD Engineering",
        "tag": "3D Modeling",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=gKGP1iFhd1s",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "cad-ev-mech-nptel-108106182",
        "platform": "NPTEL",
        "title": "Electric Vehicles and Renewable Energy",
        "provider": "IIT Madras",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/108106182",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "cad-ev-mech-nptel-112107217",
        "platform": "NPTEL",
        "title": "Product Design and Development",
        "provider": "IIT Roorkee",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/112107217",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "platform": "Coursera",
        "title": "Autodesk CAD/CAM/CAE for Mechanical Engineering",
        "provider": "Autodesk on Coursera",
        "cost": "Free Audit / Paid Cert",
        "url": "https://www.coursera.org/specializations/autodesk-cad-cam-cae-mechanical-engineering",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "mech-paid-cert",
        "platform": "Coursera",
        "title": "Autodesk CAD/CAM/CAE Specialization (Verified Certificate)",
        "provider": "Autodesk",
        "cost": "Paid · Optional",
        "url": "https://www.coursera.org/specializations/cad-cam-cae",
        "pricingTier": "paid",
        "optional": true,
        "careerRecommended": true
      }
    ],
    "referenceMaterials": [
      {
        "id": "ref-mech-1",
        "title": "FreeCAD Official Documentation Wiki",
        "source": "wiki.freecad.org",
        "type": "Official Docs",
        "url": "https://wiki.freecad.org/",
        "description": "Open parametric 3D CAD modeling guides, sketching, and assembly workflows."
      },
      {
        "id": "ref-mech-2",
        "title": "Engineering ToolBox Reference",
        "source": "engineeringtoolbox.com",
        "type": "Cheat Sheet",
        "url": "https://www.engineeringtoolbox.com/",
        "description": "Formulas, material tables, thermodynamics, and mechanical design specs."
      },
      {
        "id": "ref-mech-3",
        "title": "Open Engineering Textbooks Library",
        "source": "UMN Open Textbook Library",
        "type": "Open Textbook",
        "url": "https://open.umn.edu/opentextbooks/subjects/engineering",
        "description": "Free peer-reviewed textbooks for statics, mechanics, and thermodynamics."
      },
      {
        "id": "ref-mech-4",
        "title": "MIT 2.051 Engineering Heat Transfer",
        "source": "MIT OpenCourseWare",
        "type": "Lecture Notes",
        "url": "https://ocw.mit.edu/courses/2-051-introduction-to-heat-transfer-fall-2015/",
        "description": "Thermal modeling and battery/EV cooling principles from MIT."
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
        "url": "https://www.youtube.com/watch?v=ySQLJ41L_t4",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "civil-bim-yt-jl83-Kn6CAI",
        "platform": "YouTube",
        "videoId": "jl83-Kn6CAI",
        "title": "Revit Complete Tutorial (Civil + Architecture + Structure)",
        "provider": "CADD MANIAC",
        "tag": "12.5-Hr BIM",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=jl83-Kn6CAI",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "civil-bim-yt-hthQ1WDtXs8",
        "platform": "YouTube",
        "videoId": "hthQ1WDtXs8",
        "title": "AutoCAD Complete Course for Beginners (3+ Hours)",
        "provider": "AutoCAD Guide",
        "tag": "Fast Track",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=hthQ1WDtXs8",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "civil-bim-nptel-105105166",
        "platform": "NPTEL",
        "title": "Structural Analysis-I",
        "provider": "IIT Kharagpur",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/105105166",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "platform": "Coursera",
        "title": "Construction Management Specialization",
        "provider": "Columbia University",
        "cost": "Free Audit / Paid Cert",
        "url": "https://www.coursera.org/specializations/construction-management",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "civil-paid-cert",
        "platform": "Coursera",
        "title": "Autodesk Certified Professional: Revit for Structural Design",
        "provider": "Autodesk",
        "cost": "Paid · Optional",
        "url": "https://www.coursera.org/learn/autodesk-revit-structural-design-exam-prep",
        "pricingTier": "paid",
        "optional": true,
        "careerRecommended": true
      }
    ],
    "referenceMaterials": [
      {
        "id": "ref-civil-1",
        "title": "MIT 1.050 Solid Mechanics Notes",
        "source": "MIT OpenCourseWare",
        "type": "Lecture Notes",
        "url": "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/",
        "description": "Structural equilibrium, stress/strain, bending moments, and beam theory."
      },
      {
        "id": "ref-civil-2",
        "title": "Open Engineering Textbooks Library",
        "source": "UMN Open Textbook Library",
        "type": "Open Textbook",
        "url": "https://open.umn.edu/opentextbooks/subjects/engineering",
        "description": "Peer-reviewed open civil, structural, and construction textbooks."
      },
      {
        "id": "ref-civil-3",
        "title": "Engineering ToolBox Structural Tables",
        "source": "engineeringtoolbox.com",
        "type": "Cheat Sheet",
        "url": "https://www.engineeringtoolbox.com/",
        "description": "Quick reference for beam loads, concrete mixes, steel properties, and units."
      },
      {
        "id": "ref-civil-4",
        "title": "NPTEL Structural Analysis-I Notes",
        "source": "IIT Kharagpur / NPTEL",
        "type": "Lecture Notes",
        "url": "https://nptel.ac.in/courses/105105166",
        "description": "Accredited IIT lecture material for trusses, arches, and matrix methods."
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
        "url": "https://www.youtube.com/watch?v=PSNXoAs2FtQ",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "product-finance-analytics-yt-cnjhHZNJEDk",
        "platform": "YouTube",
        "videoId": "cnjhHZNJEDk",
        "title": "2026 Free Data Analyst Bootcamp (24+ Hours)",
        "provider": "Alex The Analyst",
        "tag": "Complete Track",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=cnjhHZNJEDk",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "product-finance-analytics-yt-wQQR60KtnFY",
        "platform": "YouTube",
        "videoId": "wQQR60KtnFY",
        "title": "Ultimate Data Analyst Bootcamp + Portfolio Projects",
        "provider": "Alex The Analyst",
        "tag": "Project-Based",
        "cost": "Free",
        "url": "https://www.youtube.com/watch?v=wQQR60KtnFY",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "product-finance-analytics-nptel-106106361",
        "platform": "NPTEL",
        "title": "Business Intelligence & Analytics",
        "provider": "IIT Madras",
        "cost": "Free",
        "url": "https://nptel.ac.in/courses/106106361",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "platform": "Coursera",
        "title": "Google Data Analytics Professional Certificate",
        "provider": "Google on Coursera",
        "cost": "Free Audit / Paid Cert",
        "url": "https://www.coursera.org/professional-certificates/google-data-analytics",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "platform": "Khan Academy",
        "title": "Finance, Capital Markets & Statistics",
        "provider": "Khan Academy",
        "cost": "Free",
        "url": "https://www.khanacademy.org/economics-finance-domain/core-finance",
        "pricingTier": "free",
        "optional": false,
        "careerRecommended": false
      },
      {
        "id": "biz-paid-cert",
        "platform": "Coursera",
        "title": "Google Data Analytics Professional Certificate",
        "provider": "Google Career Certificates",
        "cost": "Paid · Optional",
        "url": "https://www.coursera.org/professional-certificates/google-data-analytics",
        "pricingTier": "paid",
        "optional": true,
        "careerRecommended": true
      }
    ],
    "referenceMaterials": [
      {
        "id": "ref-biz-1",
        "title": "OpenStax Business & Economics Texts",
        "source": "OpenStax",
        "type": "Open Textbook",
        "url": "https://openstax.org/subjects/business",
        "description": "Free peer-reviewed finance, accounting, and business management textbooks."
      },
      {
        "id": "ref-biz-2",
        "title": "SQLBolt Analytics Query Practice",
        "source": "sqlbolt.com",
        "type": "Cheat Sheet",
        "url": "https://sqlbolt.com/",
        "description": "Hands-on SQL exercises for cohorts, aggregations, and KPI reporting."
      },
      {
        "id": "ref-biz-3",
        "title": "Product Manager Roadmap",
        "source": "roadmap.sh",
        "type": "Roadmap & Guide",
        "url": "https://roadmap.sh/product-manager",
        "description": "Visual career guide covering discovery, PRDs, metrics, and prioritization."
      },
      {
        "id": "ref-biz-4",
        "title": "NPTEL Business Intelligence Notes",
        "source": "IIT Madras / NPTEL",
        "type": "Lecture Notes",
        "url": "https://nptel.ac.in/courses/106106361",
        "description": "IIT lecture notes on data warehousing, dashboards, and decision analytics."
      }
    ]
  }
];
