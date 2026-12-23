import type { Dictionary } from "@/i18n/pt"

/** English version of the site. Same shape as pt.ts. */
export const en: Dictionary = {
  lang: "en",
  skipToContent: "Skip to content",
  nav: {
    label: "Site sections",
    inicio: "Home",
    perfil: "About me",
    experiencia: "Experience",
    formacao: "Education",
    destaque: "Featured",
    projetos: "Projects",
    contato: "Contact",
  },
  topBar: {
    home: "devhumberto, back to top",
    social: "Social links",
    language: "Language",
  },
  hero: {
    tagline: "From database to interface, with React, TypeScript, Node.js and PostgreSQL.",
    projects: "See My Projects",
    contact: "Contact me",
    resume: "Download resume (PDF)",
  },
  profile: {
    title: "About me",
    summary:
      "I'm a full-stack developer with 4 years in IT, more than 2 of them focused on software development. I work from the data model to the interface with React, TypeScript, Node.js and PostgreSQL, with automated tests and attention to accessibility. My background in support, infrastructure and the TOTVS Protheus ERP gives me a view of systems in production, and my law degree helps me read requirements precisely and explain solutions clearly.",
    technologies: "Technologies",
    resume: "Online resume",
  },
  trajectory: {
    experience: "Experience",
    experienceList: "Work experience",
    education: "Education",
    educationList: "Education and certificates",
    now: "present",
    experienceItems: [
      {
        period: "Jul 2026 – present",
        role: "Full-Stack Developer",
        company: "Meu Vestir",
        description: "End-to-end features, from the database to the interface, in production: Mercado Pago payments, AI and automated tests.",
      },
      {
        period: "Feb 2025 – present",
        role: "Development Analyst",
        company: "Millenium Software",
        description: "Interfaces in React, JavaScript and Tailwind on top of PostgreSQL, with testing before release and fixes in production. Promoted after 2 years in support.",
      },
      {
        period: "Apr 2024 – Jan 2025",
        role: "Development Analyst",
        company: "Cooperfibra",
        description: "TOTVS Protheus customization in ADVPL and SQL Server reports, working with the tax, billing and finance teams.",
      },
      {
        period: "Feb 2023 – Apr 2024",
        role: "IT Support Analyst (Junior to Mid-level)",
        company: "Millenium Software",
        description: "L1 and L2 tickets, SQL queries and customer training.",
      },
      {
        period: "May 2022 – Feb 2023",
        role: "IT Assistant",
        company: "AGROVARGAS",
        description: "Infrastructure, networking, backups and internal support.",
      },
    ],
    before: "Before IT: law practice and public administration.",
    educationItems: [
      {
        period: "2023 – 2025",
        title: "Associate degree in Systems Analysis and Development",
        place: "IFMT, Campo Verde campus",
      },
      {
        period: "2014 – 2018",
        title: "Bachelor of Laws",
        place: "Universidade de Cuiabá",
      },
    ],
    awardsList: "Awards",
    awards: [
      "3rd place at Batalha das Startups 2026 (Record News), with the Meu Vestir project",
      "Student Merit Trophy · IFMT 2025, for App193",
    ],
    certificates: "Certificates",
    certificateItems: [
      "Rocketseat: NLW Expert (React), 2024",
      "Rocketseat: NLW Pocket (JavaScript, Full-stack), 2024",
      "Alura: JavaScript, CSS Grid, HTML5 and CSS3",
    ],
    languages: "Languages: Portuguese (native) · English (basic)",
  },
  featured: {
    title: "Featured",
    now: "I'm currently building",
    stack:
      "I work from the database to the interface: API with Fastify, Prisma and Zod, payments integration (Mercado Pago), front end in React and Tailwind, and automated tests with Jest.",
    cta: "Check it out!",
    chooseScreen: "Choose a Meu Vestir screen",
    showScreen: (title: string) => `Show ${title}`,
  },
  projects: {
    title: "My Projects",
    githubLabel: "See my GitHub",
    githubTitle: "Open my GitHub",
    links: "Project links",
    videoLabel: "Video demo",
    closeVideo: "Close video",
  },
  carousel: {
    previous: (name: string) => `Previous ${name} screen`,
    next: (name: string) => `Next ${name} screen`,
    roleDescription: "carousel",
    region: (name: string) => `${name} screens`,
    choose: (name: string) => `Choose a ${name} screen`,
    view: (title: string) => `View ${title}`,
    goTo: (title: string) => `Go to ${title}`,
    play: (title: string) => `Watch: ${title}`,
  },
  contact: {
    title: "Get in Touch!",
    text: "For projects and partnerships, reach out through any of my social links.",
    resume: "Online resume",
    workana: "Workana profile",
  },
  portraitAlt: (name: string) => `Photo of ${name}`,
  projectItems: {
    app193: {
      summary:
        "Emergency dispatch system for the Campo Verde (MT) Military Fire Department: citizens call for help from their phone with the location confirmed on a map, and the crew answers and dispatches vehicles from a web dashboard.",
      highlight: "Student Merit Trophy · IFMT 2025",
      links: ["Mobile app", "API", "Web dashboard", "Watch video demo"],
      screens: [
        {
          title: "Video demo",
          description: "From the call on the phone to dispatch on the dashboard, in 49 seconds. Click to watch.",
          alt: "Cover of the App193 demo video",
        },
        {
          title: "Citizen login",
          description: "App access, with two-step sign-up and a shortcut to call 193.",
          alt: "App193 login screen",
        },
        {
          title: "Emergency type",
          description: "Fire, drowning, accident, hit-and-run, choking and respiratory arrest.",
          alt: "App193 screen for choosing the emergency type",
        },
        {
          title: "Location on the map",
          description: "The point is captured by GPS and confirmed on the map before the call is sent.",
          alt: "App193 screen with the map to confirm the location",
        },
        {
          title: "Incident details",
          description: "Number of victims, condition, geocoded address and description.",
          alt: "App193 screen with the incident details",
        },
        {
          title: "Crew dashboard",
          description: "Incidents by priority, vehicle dispatch, metrics and an audit trail.",
          alt: "App193 web dashboard with the list of open incidents",
        },
      ],
    },
    "meu-vestir": {
      summary: "Inclusive digital fitting room for fashion stores: the customer uploads a photo, AI creates the avatar and she tries on looks by combining up to 3 pieces.",
      highlight: "3rd place at Batalha das Startups 2026 (Record News)",
      links: ["Website", "Demo", "3rd place news"],
      screens: [
        {
          title: "Avatar creation",
          description: "The customer uploads a photo and AI creates the avatar that will wear the pieces.",
          alt: "Meu Vestir screen saying the avatar is ready",
        },
        {
          title: "Choosing pieces",
          description: "Combine up to 3 pieces per try, with a counter of remaining looks.",
          alt: "Meu Vestir screen for choosing up to 3 pieces to try on",
        },
        {
          title: "Finished look",
          description: "Fitting room result, with the option to try another piece or pick the look.",
          alt: "Meu Vestir screen showing the finished look on the avatar",
        },
      ],
    },
    peculium: {
      summary:
        "Personal and family finance: it imports the card statement, separates what belongs to someone else and shows who owes whom at the end of the month.",
      links: ["Open Peculium"],
      screens: [
        {
          title: "The month on one screen",
          description: "Personal and family finance: what has come in and gone out, what is only yours and what is still expected.",
          alt: "Peculium home screen with the month's balances",
        },
        {
          title: "Card statement",
          description: "Imports CSV or OFX without duplicating entries and turns someone else's purchase into a receivable.",
          alt: "Peculium screen with the card statement split by person and category",
        },
        {
          title: "Splitting with friends",
          description: "Everyone logs what they paid; the system nets it all out and shows who owes whom.",
          alt: "Peculium screen with a group's monthly settlement",
        },
      ],
    },
  },
}
