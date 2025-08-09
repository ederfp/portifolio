import { Github, Linkedin, Mail } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="border-t mt-16">
      <div className="container mx-auto px-4 py-10 grid gap-4 md:grid-cols-3">
        <div>
          <p className="font-semibold">Portfólio</p>
          <p className="text-sm text-muted-foreground mt-2">Desenvolvimento Web, Automação e IoT.</p>
        </div>
        <div className="text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Portfólio — Todos os direitos reservados.</p>
        </div>
        <div className="flex gap-3 md:justify-end">
          <a href="mailto:contato@exemplo.com" aria-label="E-mail" className="p-2 rounded-md hover:bg-accent smooth"><Mail /></a>
          <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub" className="p-2 rounded-md hover:bg-accent smooth"><Github /></a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-2 rounded-md hover:bg-accent smooth"><Linkedin /></a>
        </div>
      </div>
    </footer>
  );
}
