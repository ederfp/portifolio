import analyticsImg from "@/assets/project-analytics-dashboard.jpg";
import automationImg from "@/assets/project-automation-cli.jpg";
import ecommerceImg from "@/assets/project-ecommerce.jpg";
import iotImg from "@/assets/project-iot-dashboard.jpg";
import datavizImg from "@/assets/project-data-viz.jpg";

export type Project = {
  slug: string;
  title: string;
  category: "Desenvolvimento Web" | "Automação" | "IoT" | "Data";
  description: string;
  tech: string[];
  image: string;
  repoUrl?: string;
  liveUrl?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "analytics-dashboard",
    title: "Analytics Dashboard",
    category: "Desenvolvimento Web",
    description: "Painel de métricas com React, Recharts e autenticação.",
    tech: ["React", "TypeScript", "Recharts", "Shadcn"],
    image: analyticsImg,
    repoUrl: "https://github.com/",
    liveUrl: "#",
  },
  {
    slug: "automation-cli",
    title: "Automation CLI",
    category: "Automação",
    description: "Ferramenta CLI para automatizar deploys e rotinas.",
    tech: ["Node.js", "TypeScript", "CI/CD"],
    image: automationImg,
    repoUrl: "https://github.com/",
    liveUrl: "#",
  },
  {
    slug: "ecommerce-ui",
    title: "E-commerce UI",
    category: "Desenvolvimento Web",
    description: "Frontend moderno para e-commerce com filtros e carrinho.",
    tech: ["React", "Tailwind"],
    image: ecommerceImg,
    repoUrl: "https://github.com/",
    liveUrl: "#",
  },
  {
    slug: "iot-monitoring",
    title: "IoT Monitoring",
    category: "IoT",
    description: "Dashboard para monitoramento de dispositivos IoT em tempo real.",
    tech: ["React", "WebSockets", "Map"],
    image: iotImg,
    repoUrl: "https://github.com/",
    liveUrl: "#",
  },
  {
    slug: "data-visualizer",
    title: "Data Visualizer",
    category: "Data",
    description: "Exploração interativa de dados com gráficos avançados.",
    tech: ["D3.js", "React"],
    image: datavizImg,
    repoUrl: "https://github.com/",
    liveUrl: "#",
  },
];
