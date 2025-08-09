import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import profile from "@/assets/profile-hero.jpg";

const Index = () => {
  return (
    <>
      <SEO
        title="Portfólio | Desenvolvedor Full-Stack"
        description="Portfólio com projetos de Desenvolvimento Web, Automação e IoT."
        canonical="/"
      />
      <section className="container mx-auto px-4 pt-20 pb-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            Desenvolvedor Full-Stack
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Construo aplicações web rápidas, escaláveis e automatizações eficientes.
          </p>
          <div className="mt-8 flex gap-3">
            <Link to="/projects">
              <Button variant="hero" size="lg">Ver Projetos</Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg">Entrar em Contato</Button>
            </Link>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-2 text-sm text-muted-foreground">
            <li>• Desenvolvimento Web</li>
            <li>• Automação</li>
            <li>• IoT</li>
            <li>• UI/UX pragmática</li>
          </ul>
        </div>
        <div className="justify-self-center">
          <img
            src={profile}
            alt="Foto profissional do desenvolvedor"
            className="w-72 h-72 object-cover rounded-lg shadow-elevated"
            loading="lazy"
          />
        </div>
      </section>
    </>
  );
};

export default Index;
