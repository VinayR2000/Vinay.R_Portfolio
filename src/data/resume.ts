export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface ExperienceEntry {
  title: string;
  company: string;
  location: string;
  tenure: string;
  responsibilities: string[];
}

export interface ProjectEntry {
  name: string;
  description: string;
}

export interface EducationEntry {
  institution: string;
  degree: string;
  duration: string;
}

export interface ResumeData {
  name: string;
  title: string;
  summary: string;
  contact: {
    email: string;
    phone: string;
    linkedin: string;
  };
  skills: SkillCategory[];
  experience: ExperienceEntry[];
  projects: ProjectEntry[];
  education: EducationEntry[];
}

export const resumeData: ResumeData = {
  name: "Vinay R",
  title: "Java Full Stack Developer",
  summary:
    "Java Full Stack Developer with 4 years of experience in software engineering and expertise in Java/J2EE technologies. Skilled in full SDLC, Agile/Scrum methodologies, and REST API development for web and cloud-based applications. Strong problem-solving abilities with a focus on enhancing performance and reducing production costs. Experienced in CI/CD pipelines for automating build and deployment processes. Collaborative team player who stays updated with the latest industry trends and technologies.",
  contact: {
    email: "rrvinay777@gmail.com",
    phone: "+91 8710918700",
    linkedin: "linkedin.com/in/vinay-r-2172a9217",
  },
  skills: [
    { category: "Languages", skills: ["Java", "TypeScript", "JavaScript", "SQL", "HTML5", "CSS3", "Python"] },
    { category: "Frameworks", skills: ["Spring Boot", "Hibernate", "JPA", "Angular", "React", "Next.js", "Bootstrap", "Tailwind CSS"] },
    { category: "CI/CD Tools", skills: ["Apache Maven", "Git", "Jenkins CI", "GitHub Actions"] },
    { category: "Databases", skills: ["MySQL", "PostgreSQL", "MongoDB", "Redis"] },
    { category: "Cloud Services", skills: ["AWS Lambda", "AWS S3", "AWS EC2", "Azure"] },
    { category: "UI Frameworks", skills: ["Angular", "React", "Vue.js", "Material UI"] },
    { category: "Containerization", skills: ["Docker", "Kubernetes", "Helm"] },
    { category: "Architecture", skills: ["Microservices", "Event-Driven", "REST", "GraphQL"] },
    { category: "Event Streaming Platforms", skills: ["Apache Kafka", "Kafka UI", "RabbitMQ"] },
    { category: "AI & ML Tools", skills: ["OpenAI API", "LangChain", "TensorFlow", "Hugging Face", "ChatGPT", "GitHub Copilot", "Prompt Engineering"] },
    { category: "Tools", skills: ["Eclipse", "IntelliJ IDEA", "VS Code", "Postman", "Jira", "SonarQube"] },
    { category: "Operating Systems", skills: ["Linux", "Windows", "macOS"] },
  ],
  experience: [
    {
      title: "Software Engineer",
      company: "British Telecom",
      location: "Bangalore, India",
      tenure: "Oct 2022 - Present",
      responsibilities: [
        "Developed and maintained scalable Telecom OSS applications using Java 8 and Spring Boot 2.7 ensuring high performance and reliability",
        "Modernized legacy codebases ensuring compatibility with latest Java libraries and eliminating vulnerabilities",
        "Engineered and automated business processes with JBPM creating workflow charts for operational efficiency",
        "Designed and implemented REST APIs for seamless CRUD operations adhering to best coding practices",
        "Worked on WFMT Automation, NetOps Transformation projects and handled live production issues",
        "Crafted JUnit 5 test cases with Mockito ensuring robust and reliable software through comprehensive testing",
        "Fixed SonarQube issues and improved code quality through regular code reviews and optimization",
        "Designed and implemented Two Factor Authentication for external interfaces to improve application security",
        "Implemented migration of data from global legacy systems to NetOps systems efficiently",
      ],
    },
  ],
  projects: [
    {
      name: "WFMT Automation Projects",
      description:
        "Worked on workflow automation and telecom operational support systems. Implemented secure Two Factor Authentication mechanism for external interfaces.",
    },
    {
      name: "Compliance Governance Platform",
      description:
        "Worked on backend services including Template Service and implemented various features, enhancements, and business requirements.",
    },
    {
      name: "Helpdesk Platform",
      description:
        "Worked on backend development and enhancement of Helpdesk Platform for issue tracking and ticket management. Implemented REST APIs, optimized workflows, fixed production issues.",
    },
    {
      name: "NetOps Transformation",
      description:
        "Contributed to transformation and migration projects for telecom operations improving performance and operational efficiency.",
    },
  ],
  education: [
    {
      institution: "Atria Institute of Technology, Bangalore, India",
      degree: "Bachelor of Computer Science & Engineering",
      duration: "2018 - 2022",
    },
  ],
};
