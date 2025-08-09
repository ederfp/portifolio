import SEO from "@/components/SEO";
import { PROJECTS } from "@/data/projects";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Projects() {
  const categories = ["Todos", ...Array.from(new Set(PROJECTS.map((p) => p.category)))];
  const [cat, setCat] = useState<string>("Todos");
  const filtered = cat === "Todos" ? PROJECTS : PROJECTS.filter((p) => p.category === cat);

  return (
    <>
      <SEO title="Projetos | Portfólio" description="Veja meus principais projetos organizados por categoria." canonical="/projects" />
      <section className="container mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold mb-6">Projetos</h1>
        <Tabs value={cat} onValueChange={setCat}>
          <TabsList className="mb-8 flex flex-wrap">
            {categories.map((c) => (
              <TabsTrigger key={c} value={c}>
                {c}
              </TabsTrigger>
            ))}
          </TabsList>
          <TabsContent value={cat} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 data-[state=inactive]:block">
            {filtered.map((p) => (
              <Link
                to={`/projects/${p.slug}`}
                key={p.slug}
                className="group block rounded-lg border overflow-hidden hover:shadow-elevated smooth bg-card"
              >
                <img src={p.image} alt={`Imagem do projeto ${p.title}`} className="h-40 w-full object-cover" loading="lazy" />
                <div className="p-4">
                  <h3 className="font-semibold group-hover:underline">{p.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{p.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.tech.slice(0, 3).map((t) => (
                      <Badge key={t} variant="secondary">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </TabsContent>
        </Tabs>
      </section>
    </>
  );
}
