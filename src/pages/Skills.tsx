import SEO from "@/components/SEO";
import { Badge } from "@/components/ui/badge";

const groups = [
  { title: "Front-end", items: ["React", "TypeScript", "Tailwind", "Shadcn UI"] },
  { title: "Back-end", items: ["Node.js", "Express", "REST", "Edge Functions"] },
  { title: "Automação", items: ["Playwright", "Puppeteer", "CI/CD", "Scripting"] },
  { title: "Banco de Dados", items: ["PostgreSQL", "Supabase", "SQL"] },
  { title: "Ferramentas", items: ["Git", "Vite", "Vitest", "ESLint"] },
];

export default function Skills() {
  return (
    <>
      <SEO title="Habilidades | Portfólio" description="Principais habilidades técnicas por categoria." canonical="/skills" />
      <section className="container mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold mb-6">Habilidades</h1>
        <div className="grid md:grid-cols-2 gap-6">
          {groups.map((g) => (
            <div key={g.title} className="rounded-lg border p-5 bg-card">
              <h2 className="font-semibold">{g.title}</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {g.items.map((i) => (
                  <Badge key={i} variant="secondary">
                    {i}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
