import SEO from "@/components/SEO";
import profile from "@/assets/profile-hero.jpg";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <>
      <SEO title="Sobre Mim | Portfólio" description="Trajetória, formação e paixão por programação." canonical="/about" />
      <section className="container mx-auto px-4 py-16 grid md:grid-cols-3 gap-8 items-start">
        <div className="md:col-span-1">
          <img src={profile} alt="Foto do desenvolvedor" className="w-full max-w-sm rounded-lg shadow-elevated" loading="lazy" />
        </div>
        <article className="md:col-span-2">
          <h1 className="text-3xl font-bold">Sobre Mim</h1>
          <p className="mt-4 text-muted-foreground">Sou desenvolvedor focado em criar produtos sólidos e acessíveis. Atuo com Front-end e Back-end, com experiência em automação e integrações.</p>
          <p className="mt-3 text-muted-foreground">Gosto de transformar problemas complexos em soluções elegantes e de alto desempenho.</p>
          <div className="mt-6 flex gap-3">
            <a href="#" target="_blank" rel="noreferrer"><Button variant="outline">Baixar CV (PDF)</Button></a>
            <Link to="/contact"><Button>Entre em Contato</Button></Link>
          </div>
        </article>
      </section>
    </>
  );
}
