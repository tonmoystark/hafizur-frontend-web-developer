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
      { name: "HTML", icon: <SiHtml5 />, level: 95, color: "#E34F26" },
      { name: "CSS", icon: <SiCss3 />, level: 90, color: "#1572B6" },
      { name: "Sass", icon: <SiSass />, level: 80, color: "#CC6699" },
      { name: "TailwindCSS", icon: <SiTailwindcss />, level: 90, color: "#06B6D4" },
      { name: "shadcn/ui", icon: <SiShadcnui />, level: 85, color: "#000000" },
      { name: "JavaScript", icon: <SiJavascript />, level: 85, color: "#F7DF1E" },
      { name: "React", icon: <SiReact />, level: 85, color: "#0EA5E9" },
      { name: "Next.js", icon: <SiNextdotjs />, level: 80, color: "#000000" },
      { name: "TanStack Query", icon: <SiReactquery />, level: 80, color: "#FF4154" },
    ],
  },
  {
    title: "Animation",
    skills: [
      { name: "Framer Motion", icon: <SiFramer />, level: 80, color: "#0055FF" },
      { name: "GSAP", icon: <SiGreensock />, level: 70, color: "#65A30D" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", icon: <SiNodedotjs />, level: 80, color: "#16A34A" },
      { name: "Express", icon: <SiExpress />, level: 80, color: "#000000" },
      { name: "PHP", icon: <SiPhp />, level: 80, color: "#777BB4" },
      { name: "Laravel", icon: <SiLaravel />, level: 70, color: "#FF2D20" },
      { name: "Stripe", icon: <SiStripe />, level: 75, color: "#635BFF" },
    ],
  },
  {
    title: "Database",
    skills: [
      { name: "Prisma", icon: <SiPrisma />, level: 80, color: "#000000" },
      { name: "PostgreSQL", icon: <SiPostgresql />, level: 75, color: "#336791" },
      { name: "MongoDB", icon: <SiMongodb />, level: 80, color: "#15803D" },
      { name: "MySQL", icon: <SiMysql />, level: 75, color: "#4479A1" },
    ],
  },
  {
    title: "Others",
    skills: [
      { name: "TypeScript", icon: <SiTypescript />, level: 75, color: "#007ACC" },
      { name: "Vercel", icon: <SiVercel />, level: 80, color: "#000000" },
      { name: "Netlify", icon: <SiNetlify />, level: 80, color: "#00C7B7" },
      { name: "Render", icon: <SiRender />, level: 80, color: "#000000" },
    ],
  },
];
