/**
 * DATA - Experience & Statistics
 * Edit your working experience and portfolio statistics here.
 */
interface JobDetail {
  id: number;
  description: string;
}

export interface Experience {
  translationKey?: string;
  image: string;
  company: string;
  location: string;
  role: string;
  duration: string;
  details: JobDetail[];
  summary: string;
  link: string;
}

export const statistics = [
  { labelKey: "stat1", value: "3" },
  { labelKey: "stat2", value: "6" },
  { labelKey: "stat3", value: "2+" },
  { labelKey: "stat4", value: "6+" },
];

export const experiences: Experience[] = [
  {
    translationKey: "bhayangkara",
    image: "/images/experience/bhy.png",
    company: "Rumah Sakit Bhayangkara Balikpapan",
    location: "Balikpapan",
    role: "Software Engineer, Application & IT Support",
    duration: "Sep 2026 - Present",
    details: [
      {
        id: 1,
        description:
          "Custom SIMRS Khanza Development: Developing and customizing SIMRS Khanza modules and features tailored to hospital clinical and administrative workflows.",
      },
      {
        id: 2,
        description:
          "SIMRS Application Support: Providing hands-on troubleshooting, bug resolution, and day-to-day operational support for SIMRS users across hospital departments.",
      },
      {
        id: 3,
        description:
          "Server & Monitoring Infrastructure: Provisioning, configuring, and maintaining hospital servers, including setting up server monitoring with Grafana and Prometheus.",
      },
      {
        id: 4,
        description:
          "IT Support & Hardware Operations: Assisting with CCTV installation, resolving printer and peripheral issues, and handling general on-site technical support.",
      },
    ],
    summary:
      "Combining software engineering, application support, server infrastructure, and hands-on IT support to keep hospital clinical systems and operations running reliably.",
    link: "https://rsbhayangkarabalikpapan.com/",
  },
  {
    image: "/images/experience/rivolta.webp",
    company: "Rivolta Solusi Teknologi",
    location: "Samarinda",
    role: "Software Engineer - Intern",
    duration: "Jun 2025 - Dec 2025",
    details: [
      {
        id: 1,
        description:
          "Develop web applications using React, Express, and other modern technologies.",
      },
      {
        id: 2,
        description:
          "Enhance existing applications to improve efficiency, performance, and user experience.",
      },
      {
        id: 3,
        description:
          "Collaborate with cross-functional teams to design and launch new features effectively.",
      },
    ],
    summary:
      "Gained hands-on experience in full-stack development, strengthening skills in modern web to deliver high-quality software solutions.",
    link: "https://www.rivoltatech.com/",
  },
];
