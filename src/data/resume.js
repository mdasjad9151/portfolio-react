import { FaGithub, FaLinkedin, FaCode, FaEnvelope, FaPhone } from "react-icons/fa";
import { LuFileText } from "react-icons/lu";

export const resumeData = {
    name: "Mohd Asjad",
    role: "Software Engineer",
    contact: {
        phone: "+91 9151701602",
        email: "asjad.ajic@gmail.com",
        location: "Bengaluru, Karnataka",
        social: [
            { name: "LinkedIn", icon: FaLinkedin, url: "https://linkedin.com/in/https://www.linkedin.com/in/mohd-asjad-211405228/-ajic" }, // Placeholder guess or empty
            { name: "GitHub", icon: FaGithub, url: "https://github.com/mdasjad9151" }, // Placeholder 
            { name: "LeetCode", icon: FaCode, url: "https://leetcode.com/" },
            { name: "Portfolio", icon: LuFileText, url: "#" },
        ],
    },
    skills: {
        languages: ["Python", "Java", "C/C++", "JavaScript"],
        frameworks: ["FastAPI", "Streamlit", "Django", "Django Channels", "REST API", "WebSocket", "HTML5", "Tailwind CSS", "Chart.js"],
        databases: ["PostgreSQL", "MySQL", "MongoDB", "PgBouncer", "MariaDB", "Redis", "RabbitMQ", "Azure Service Bus"],
        ml_ds: ["Numpy", "Pandas", "Scikit-learn", "OpenCV"],
        devops: ["Docker", "Git/GitHub", "GitLab", "Linux"],
        tools: ["VS Code", "Postman"],
        concepts: ["OOP", "DBMS", "OS", "SOLID", "DSA", "Computer Networks", "Microservices", "DDD", "Facade Pattern"],
    },
    experience: [
        {
            company: "Health Vectors",
            role: "Software Engineer",
            period: "Jul 2025 - Present",
            location: "Bengaluru, Karnataka",
            description: [
                "Developed 15+ RESTful APIs using FastAPI and Domain-Driven Design (DDD) principles testing system scalability and modularity.",
                "Optimized the Analytic Engine by migrating it from Flask to FastAPI, achieving asynchronous processing and 10% performance gains on critical computation tasks.",
                "Decoupled the engine from other services using Azure Service Bus to ensure resilient, non-blocking data exchange.",
                "Developed an interactive analytics dashboard from scratch using Streamlit to analyze repeat user engagement, producing 50% more actionable insights through LLM-driven insight summarization and prompt engineering.",
                "Optimized 10+ resource-intensive queries by implementing PostgreSQL Common Table Expressions (CTEs), significantly reducing redundant data fetching.",
                "Implemented PgBouncer for PostgreSQL connection pooling and load balancing, reducing connection saturation and delivering 2x database stability.",
                "Contributed to 10+ requirement-gathering initiatives, designing and implementing new analytical rules and logic.",
                "Collaborated with cross-functional teams in an Agile (Scrum) environment.",
            ],
        },
    ],
    projects: [
        {
            name: "GymConnect",
            tech: ["Python", "Django", "JavaScript", "WebSockets", "Tailwind", "PostgreSQL", "Docker"],
            description: "Built a modular, production-ready full-stack social media + management application using Django. Implemented real-time 1:1 chat and video streaming using WebSockets for low-latency communications.",
        },
        {
            name: "Gender Voice Detection System",
            tech: ["Python", "Scikit-learn", "Numpy", "Pandas"],
            description: "Built a Facade-based ML pipeline to manage data preprocessing, training, evaluation, and persistence through a single unified interface. Implemented feedback-driven continuous learning with incremental retraining, achieving 99.4% model accuracy.",
        },
    ],
    education: [
        {
            institution: "Department of Computer Science, AMU, Aligarh",
            degree: "Master in Computer Application",
            period: "Aug 2023 - Jun 2025",
            score: "CGPA: 8.00/10.00",
        },
        {
            institution: "Department of Computer Science, AMU, Aligarh",
            degree: "Bachelor of Science in Computer Application",
            period: "Sep 2020 - Jun 2023",
            score: "CGPA: 8.27/10.00",
        },
    ],
    achievements: [
        "Top 10 Finalist in AMUHACKS 2.0 (2023), a hackathon organized by GDSC AMU.",
        "Data Structures and Algorithms (Udemy, Completed: Dec, 2022).",
        "Published a guide on implementing the Facade pattern in Machine Learning, reaching 50+ views.",
    ],
};
