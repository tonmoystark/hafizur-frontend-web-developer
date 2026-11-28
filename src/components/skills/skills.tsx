import {
  SiCss3,
  SiExpress,
  SiFramer,
  SiGreensock,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiMongodb,
  SiMysql,
  SiNetlify,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiReactquery,
  SiRender,
  SiSass,
  SiShadcnui,
  SiStripe,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";

export const skillsData = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", role: "Semantic markup", icon: <SiHtml5 />, level: 95, color: "#E34F26" },
      { name: "CSS", role: "Layout & responsive", icon: <SiCss3 />, level: 90, color: "#1572B6" },
      { name: "Sass", role: "Modular stylesheets", icon: <SiSass />, level: 80, color: "#CC6699" },
      { name: "TailwindCSS", role: "Utility styling", icon: <SiTailwindcss />, level: 90, color: "#06B6D4" },
      { name: "shadcn/ui", role: "Accessible UI kit", icon: <SiShadcnui />, level: 85, color: "#000000" },
      { name: "JavaScript", role: "ES6+ & DOM logic", icon: <SiJavascript />, level: 85, color: "#F7DF1E" },
      { name: "React", role: "Component architecture", icon: <SiReact />, level: 85, color: "#0EA5E9" },
      { name: "Next.js", role: "App Router & SSR", icon: <SiNextdotjs />, level: 80, color: "#000000" },
      { name: "TanStack Query", role: "Server state & cache", icon: <SiReactquery />, level: 80, color: "#FF4154" },
    ],
  },
  {
    title: "Animation",
    skills: [
      { name: "Framer Motion", role: "Spring UI motion", icon: <SiFramer />, level: 80, color: "#0055FF" },
      { name: "GSAP", role: "Scroll timelines", icon: <SiGreensock />, level: 70, color: "#65A30D" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", role: "Server runtime", icon: <SiNodedotjs />, level: 80, color: "#16A34A" },
      { name: "Express", role: "REST APIs", icon: <SiExpress />, level: 80, color: "#000000" },
      { name: "PHP", role: "Server scripting", icon: <SiPhp />, level: 80, color: "#777BB4" },
      { name: "Laravel", role: "MVC framework", icon: <SiLaravel />, level: 70, color: "#FF2D20" },
      { name: "Stripe", role: "Payments & billing", icon: <SiStripe />, level: 75, color: "#635BFF" },
    ],
  },
  {
    title: "Database",
    skills: [
      { name: "Prisma", role: "Type-safe ORM", icon: <SiPrisma />, level: 80, color: "#000000" },
      { name: "PostgreSQL", role: "Relational SQL", icon: <SiPostgresql />, level: 75, color: "#336791" },
      { name: "MongoDB", role: "Document database", icon: <SiMongodb />, level: 80, color: "#15803D" },
      { name: "MySQL", role: "Structured queries", icon: <SiMysql />, level: 75, color: "#4479A1" },
    ],
  },
  {
    title: "Others",
    skills: [
      { name: "TypeScript", role: "Static type safety", icon: <SiTypescript />, level: 75, color: "#007ACC" },
      { name: "Vercel", role: "Frontend deployment", icon: <SiVercel />, level: 80, color: "#000000" },
      { name: "Netlify", role: "Static & CI deploys", icon: <SiNetlify />, level: 80, color: "#00C7B7" },
      { name: "Render", role: "Cloud web services", icon: <SiRender />, level: 80, color: "#000000" },
    ],
  },
];
