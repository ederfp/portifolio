import { Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Github, Linkedin } from "lucide-react";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `smooth px-3 py-2 rounded-md text-sm ${isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground hover:bg-accent"}`;

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur bg-background/80 border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="font-bold tracking-tight text-lg">Portfólio</Link>
        <nav className="hidden md:flex items-center gap-1">
          <NavLink to="/projects" className={navLinkClass}>Projetos</NavLink>
          <NavLink to="/skills" className={navLinkClass}>Habilidades</NavLink>
          <NavLink to="/about" className={navLinkClass}>Sobre</NavLink>
          <NavLink to="/contact" className={navLinkClass}>Contato</NavLink>
        </nav>
        <div className="flex items-center gap-2">
          <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub" className="p-2 rounded-md hover:bg-accent smooth">
            <Github className="opacity-80" />
          </a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-2 rounded-md hover:bg-accent smooth">
            <Linkedin className="opacity-80" />
          </a>
          <Link to="/contact">
            <Button variant="glass" size="sm">Vamos conversar</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
