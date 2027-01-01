/**
 * DATA - Tech Stack & Skills
 * Define your tech stack and group them into skill categories.
 * You can use DevIcons (https://devicon.dev/) for the logos.
 */
type TechCategory =
    | "language"
    | "frontend"
    | "backend"
    | "database" 
    | "devops"   
    | "library"  
    | "data";

/**
 * Domain filters shown in the Skills section.
 * A tech can belong to multiple domains (e.g. Python -> data_science + data_engineer).
 */
export type TechDomain = "web" | "data_science" | "data_engineer" | "infra";

interface TechStack {
    name: string;
    category: TechCategory;
    type: string;
    logo: string;
    url: string;
    domains: TechDomain[];
}

export const techStack: TechStack[] = [
  // --- LANGUAGES ---
  {
    name: "JavaScript",
    category: "language",
    type: "Programming Language",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    domains: ["web"],
  },
  {
    name: "TypeScript",
    category: "language",
    type: "Programming Language",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
    url: "https://www.typescriptlang.org/",
    domains: ["web"],
  },
  {
    name: "Python",
    category: "language",
    type: "Programming Language",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
    url: "https://www.python.org/",
    domains: ["data_science", "data_engineer"],
  },

  // --- FRONTEND ---
  {
    name: "React",
    category: "frontend",
    type: "JavaScript Library",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
    url: "https://react.dev/",
    domains: ["web"],
  },
  {
    name: "Next.js",
    category: "frontend",
    type: "React Framework",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
    url: "https://nextjs.org/",
    domains: ["web"],
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    type: "CSS Framework",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
    url: "https://tailwindcss.com/",
    domains: ["web"],
  },
  {
    name: "Bootstrap",
    category: "frontend",
    type: "CSS Framework",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg",
    url: "https://getbootstrap.com/",
    domains: ["web"],
  },

  // --- BACKEND ---
  {
    name: "NodeJS",
    category: "backend",
    type: "JavaScript Runtime",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
    url: "https://nodejs.org/en",
    domains: ["web"],
  },
  {
    name: "ExpressJS",
    category: "backend",
    type: "Web Framework",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg",
    url: "https://expressjs.com/",
    domains: ["web"],
  },
  {
    name: "NestJS",
    category: "backend",
    type: "Web Framework",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg",
    url: "https://nestjs.com/",
    domains: ["web"],
  },

  // --- DATABASE ---
  {
    name: "MySQL",
    category: "database",
    type: "Database",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original-wordmark.svg",
    url: "https://www.mysql.com/",
    domains: ["web", "data_engineer"],
  },
  {
    name: "PostgreSQL",
    category: "database",
    type: "Database",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
    url: "https://www.postgresql.org/",
    domains: ["web", "data_engineer"],
  },
  {
    name: "MongoDB",
    category: "database",
    type: "Database",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original-wordmark.svg",
    url: "https://www.mongodb.com/",
    domains: ["web"],
  },

  // --- LIBRARIES & ORM ---
  {
    name: "Prisma",
    category: "library",
    type: "ORM",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prisma/prisma-original.svg",
    url: "https://www.prisma.io/",
    domains: ["web"],
  },
  {
    name: "Supabase",
    category: "database",
    type: "Database",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg",
    url: "https://supabase.com/",
    domains: ["web"],
  },

  // --- DEVOPS & TOOLS ---
  {
    name: "GitHub",
    category: "devops",
    type: "Git Hosting Platform",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
    url: "https://github.com/",
    domains: ["web"],
  },
  {
    name: "Git",
    category: "devops",
    type: "Version Control",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
    url: "https://git-scm.com/",
    domains: ["web"],
  },
  {
    name: "Postman",
    category: "devops",
    type: "API Development",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg",
    url: "https://www.postman.com/",
    domains: ["web"],
  },
  {
    name: "Vercel",
    category: "devops",
    type: "Cloud Platform",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg",
    url: "https://vercel.com/",
    domains: ["web", "infra"],
  },
  {
    name: "Railway",
    category: "devops",
    type: "Cloud Platform",
    logo: "https://railway.com/brand/logo-dark.svg",
    url: "https://railway.app/",
    domains: ["web", "infra"],
  },
  {
    name: "Grafana",
    category: "devops",
    type: "Monitoring & Observability",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/grafana/grafana-original.svg",
    url: "https://grafana.com/",
    domains: ["infra"],
  },
  {
    name: "Prometheus",
    category: "devops",
    type: "Monitoring & Alerting",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prometheus/prometheus-original.svg",
    url: "https://prometheus.io/",
    domains: ["infra"],
  },
  {
    name: "Linux",
    category: "devops",
    type: "Operating System",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg",
    url: "https://www.kernel.org/",
    domains: ["infra"],
  },
  {
    name: "Ubuntu",
    category: "devops",
    type: "Linux Server OS",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/ubuntu/ubuntu-original.svg",
    url: "https://ubuntu.com/",
    domains: ["infra"],
  },
  {
    name: "LiteSpeed",
    category: "devops",
    type: "Web Server (CyberPanel)",
    logo: "/images/tech/litespeed.svg",
    url: "https://www.litespeedtech.com/",
    domains: ["web", "infra"],
  },
  {
    name: "Nginx",
    category: "devops",
    type: "Web Server & Reverse Proxy",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nginx/nginx-original.svg",
    url: "https://nginx.org/",
    domains: ["web", "infra"],
  },
  {
    name: "Bash",
    category: "devops",
    type: "Shell Scripting",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bash/bash-original.svg",
    url: "https://www.gnu.org/software/bash/",
    domains: ["infra"],
  },

  // --- DATA SCIENCE & ENGINEERING ---
  {
    name: "Scikit-learn",
    category: "data",
    type: "Data Science Library",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/scikitlearn/scikitlearn-original.svg",
    url: "https://scikit-learn.org/",
    domains: ["data_science"],
  },
  {
    name: "NumPy",
    category: "data",
    type: "Scientific Computing Library",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg",
    url: "https://numpy.org/",
    domains: ["data_science"],
  },
  {
    name: "SciPy",
    category: "data",
    type: "Scientific Computing Library",
    logo: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/scipy.svg",
    url: "https://scipy.org/",
    domains: ["data_science"],
  },
  {
    name: "Pandas",
    category: "data",
    type: "Data Analysis Library",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg",
    url: "https://pandas.pydata.org/",
    domains: ["data_science", "data_engineer"],
  },
  {
    name: "Matplotlib",
    category: "data",
    type: "Data Visualization Library",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/matplotlib/matplotlib-original.svg",
    url: "https://matplotlib.org/",
    domains: ["data_science"],
  },
  {
    name: "Seaborn",
    category: "data",
    type: "Data Visualization Library",
    logo: "https://raw.githubusercontent.com/mwaskom/seaborn/master/doc/_static/logo-mark-lightbg.svg",
    url: "https://seaborn.pydata.org/",
    domains: ["data_science"],
  },
  {
    name: "Google Colab",
    category: "data",
    type: "Cloud Notebook Environment",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecolab/googlecolab-original.svg",
    url: "https://colab.research.google.com/",
    domains: ["data_science"],
  },
  {
    name: "Jupyter Notebook",
    category: "data",
    type: "Data Science Environment",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jupyter/jupyter-original-wordmark.svg",
    url: "https://jupyter.org/",
    domains: ["data_science"],
  },
  {
    name: "Kaggle",
    category: "data",
    type: "Data Science Platform",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kaggle/kaggle-original.svg",
    url: "https://www.kaggle.com/",
    domains: ["data_science"],
  },

  // --- CONTAINERIZATION ---
  {
    name: "Docker",
    category: "devops",
    type: "Containerization Platform",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
    url: "https://www.docker.com/",
    domains: ["web", "data_engineer", "infra"],
  },
  // {
  //   name: "Apache Airflow",
  //   category: "devops",
  //   type: "Workflow Orchestration",
  //   logo: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/apacheairflow.svg",
  //   url: "https://airflow.apache.org/",
  //   domains: ["data_engineer"],
  // },
  // {
  //   name: "Apache Spark",
  //   category: "library",
  //   type: "Distributed Computing Engine",
  //   logo: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/apachespark.svg",
  //   url: "https://spark.apache.org/",
  //   domains: ["data_engineer", "data_science"],
  // },
  // {
  //   name: "Apache Kafka",
  //   category: "devops",
  //   type: "Event Streaming Platform",
  //   logo: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/apachekafka.svg",
  //   url: "https://kafka.apache.org/",
  //   domains: ["data_engineer"],
  // },
  // {
  //   name: "dbt",
  //   category: "library",
  //   type: "Analytics Engineering Tool",
  //   logo: "https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/dbt.svg",
  //   url: "https://www.getdbt.com/",
  //   domains: ["data_engineer", "data_science"],
  // },
];

export interface Skill {
  titleKey: "frontend" | "backend" | "data" | "infra";
  category: TechCategory | TechCategory[];
  icon: string; // lucide icon name or type
  skills: string[];
}
 
export const skills: Skill[] = [
  {
    titleKey: "frontend",
    category: "frontend",
    icon: "LayoutPanelLeft",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Bootstrap", "Framer Motion"],
  },
  {
    titleKey: "backend",
    category: ["backend", "database", "library"],
    icon: "Cpu",
    skills: ["Node.js", "Express.js", "NestJS", "PostgreSQL", "MySQL", "Supabase", "Prisma"],
  },
  {
    titleKey: "data",
    category: "data",
    icon: "Database",
    skills: ["Python", "Pandas", "NumPy", "SciPy", "Scikit-learn", "Matplotlib", "Seaborn", "SQL", "Jupyter Notebook"],
  },
  {
    titleKey: "infra",
    category: "devops",
    icon: "ShieldCheck",
    skills: ["Linux", "Ubuntu Server", "LiteSpeed", "CyberPanel", "Nginx", "Docker", "Grafana", "Prometheus", "Bash", "Git", "GitHub", "Vercel", "Railway"],
  },
];
