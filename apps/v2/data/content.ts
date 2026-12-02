export const content = {
  header: {
    initials: "M.",
    firstName: "MOHAMMAD",
    lastName: "SOHANUR RAHMAN",
    homeLabel: "Mohammad Sohanur Rahman, home",
    homeHref: "#top",
    navLabel: "Main navigation",
    links: [
      { label: "Work", href: "#work" },
      { label: "Projects", href: "#projects" },
      { label: "About", href: "#about" },
      { label: "Research", href: "#research" },
    ],
    contact: { label: "Say hello", href: "mailto:shohandot@gmail.com" },
  },
  hero: {
    eyebrow: "SOFTWARE · GEOINFORMATICS · RESEARCH",
    location: "HAMBURG, DE",
    title: "Software engineering",
    accent: "geoinformatics",
    description:
      "I’m Mohammad Sohanur Rahman, a software engineer with experience in frontend and full-stack development, and an academic background in geoinformatics and urban planning.",
    primary: { label: "Professional experience", href: "#work" },
    secondary: { label: "Research & education", href: "#research" },
    note: "Hamburg, Germany · Software engineering & research",
    artLabel: "software, data & spatial research",
    artCaption: "from research to application.",
  },
  ticker: [
    "FRONTEND",
    "FULL-STACK",
    "GEOINFORMATICS",
    "URBAN RESEARCH",
    "FRONTEND",
    "FULL-STACK",
  ],
  focus: {
    label: "Areas of work",
    kicker: "AREAS OF EXPERTISE",
    title: "Technical and research",
    emphasis: "background.",
    items: [
      {
        icon: "✎",
        title: "Frontend",
        description:
          "Frontend development with React, Next.js and TypeScript, including scalable applications and reusable components.",
      },
      {
        icon: "⌘",
        title: "Full-stack",
        description:
          "Backend services, APIs, cloud infrastructure and end-to-end feature delivery using Node.js and NestJS.",
      },
      {
        icon: "✳",
        title: "Geoinformatics & research",
        description:
          "Spatial data, urban systems and research informed by geodesy, GIS and planning.",
      },
    ],
  },
  work: {
    kicker: "PROFESSIONAL EXPERIENCE",
    title: "Employment &",
    emphasis: "experience.",
    description:
      "Software development and research roles across product teams and academic environments.",
  },
  projects: {
    kicker: "SELECTED WORK",
    title: "Projects &",
    emphasis: "applications.",
    description:
      "Selected academic and software projects spanning augmented reality, learning platforms and web applications.",
  },
  about: {
    kicker: "PROFILE",
    title: "Software, space",
    emphasis: "and research.",
    paragraphs: [
      "I’m Mohammad Sohanur Rahman. My background brings together software engineering, geoinformatics and urban planning. With over nine years of web development experience, I have worked on customer-facing applications, backend services and research projects.",
      "I have built frontend and full-stack products, worked in digital city science, and researched urban systems. My MSc in Geodesy and Geoinformatics and bachelor’s in Urban and Regional Planning shape how I approach spatial questions and connect research with practice.",
    ],
    tags: [
      "TypeScript & React",
      "Node.js & NestJS",
      "AI & MCP",
      "Cloud & DevOps",
      "GIS & spatial data",
      "QGIS & ArcGIS",
      "Urban research",
    ],
    educationNote:
      "MSc Geodesy & Geoinformatics · HafenCity University Hamburg",
    locationLabel: "BASED IN",
    location: "Hamburg",
    country: "GERMANY",
    caption: "software · spatial data · research",
  },
  skills: {
    kicker: "TOOLS, TECHNOLOGIES & PRACTICE",
    title: "The tools",
    emphasis: "behind the work.",
    description:
      "From interfaces and APIs to cloud infrastructure and research workflows.",
  },
  research: {
    kicker: "ACADEMIC BACKGROUND",
    title: "Research &",
    emphasis: "education.",
    description:
      "Publications and academic work in urban systems, spatial analysis and data-driven methods.",
    papers: [
      {
        kicker: "CONFERENCE PAPER · 2023",
        title:
          "Unlocking the Potential of NLP in Text Data Analysis for Sustainable Urban Development",
        details:
          "IFKAD – International Forum on Knowledge Asset Dynamics · June 7, 2023",
        link: null as { href: string; label: string } | null,
      },
      {
        kicker: "CONFERENCE PAPER · 2018",
        title:
          "An Assessment on Volume Study of Public Transportation System of Khulna-Jessore Highway, Bangladesh: A Case Study of Boyra to Shib-Bari More",
        details: "ICCESD · February 11, 2018",
        link: {
          href: "https://iccesd.kuet.ac.bd/2018/",
          label: "View conference programme",
        },
      },
      {
        kicker: "CONFERENCE PAPER · 2017",
        title:
          "Indivisualize of Private and Government Authorised Waste Collection System – A Sustainable Solution For The Community: A Case Study On Nirala and Basupara, Khulna City, Bangladesh",
        details: "WasteSafe · February 26, 2017",
        link: null,
      },
    ],
    education: [
      {
        date: "2019 — 2024",
        degree: "MSc in Geodesy and Geoinformatics",
        institution: "HafenCity University Hamburg · Hamburg, Germany",
      },
      {
        date: "2014 — 2018",
        degree: "Bachelor in Urban and Regional Planning",
        institution:
          "Khulna University of Engineering & Technology · Khulna, Bangladesh",
      },
    ],
  },
  contact: {
    kicker: "CONTACT",
    title: "Professional & research",
    emphasis: "opportunities.",
    description:
      "For software roles, research collaborations or PhD opportunities, I’d be glad to hear from you.",
    link: { label: "Get in touch", href: "mailto:shohandot@gmail.com" },
    caption: "software · research · geoinformatics",
  },
  footer: {
    name: "MOHAMMAD SOHANUR RAHMAN",
    description: "Software engineering · Geoinformatics · Hamburg",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/devsohan/" },
      { label: "GitHub", href: "https://github.com/DevSohan" },
      { label: "Email", href: "mailto:shohandot@gmail.com" },
    ],
    back: { label: "Back to top ↑", href: "#top" },
  },
};
export type SectionContent = {
  kicker: string;
  title: string;
  emphasis: string;
  description: string;
};
