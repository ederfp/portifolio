import { useParams, Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { PROJECTS } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <section className="container mx-auto px-4 py-16">
        <h1 className="text-2xl font-bold">Projeto não encontrado</h1>
        <Link to="/projects" className="text-primary underline mt-4 inline-block">
          Voltar para projetos
        </Link>
      </section>
    );
  }

  return (
    <>
      <SEO
        title={`Projeto: ${project.title} | Portfólio`}
        description={project.description}
        canonical={`/projects/${project.slug}`}
        image={project.image}
      />
      <article className="container mx-auto px-4 py-16">
        <img
          src={project.image}
          alt={`Imagem do projeto ${project.title}`}
          className="w-full max-h-[420px] object-cover rounded-lg border"
          loading="lazy"
        />
        <h1 className="text-3xl font-bold mt-6">{project.title}</h1>
        <p className="text-muted-foreground mt-2">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <Badge key={t} variant="secondary">
              {t}
            </Badge>
          ))}
        </div>
        <div className="mt-6 flex gap-3">
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noreferrer">
              <Button variant="outline">
                <Github className="mr-2" /> Código
              </Button>
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer">
              <Button>
                <ExternalLink className="mr-2" /> Ver Online
              </Button>
            </a>
          )}
        </div>
      </article>
    </>
  );
}
