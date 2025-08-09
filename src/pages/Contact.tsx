import SEO from "@/components/SEO";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";

export default function Contact() {
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    // Placeholder — integrar com Supabase futuramente
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Mensagem enviada!",
        description: "Obrigado pelo contato. Responderei em breve.",
      });
      (e.currentTarget as HTMLFormElement).reset();
    }, 600);
  }

  return (
    <>
      <SEO title="Contato | Portfólio" description="Entre em contato para oportunidades e projetos." canonical="/contact" />
      <section className="container mx-auto px-4 py-16 max-w-2xl">
        <h1 className="text-3xl font-bold mb-6">Contato</h1>
        <form onSubmit={onSubmit} className="grid gap-4">
          <div>
            <label className="block text-sm mb-1" htmlFor="name">Nome</label>
            <Input id="name" name="name" required placeholder="Seu nome" />
          </div>
          <div>
            <label className="block text-sm mb-1" htmlFor="email">E-mail</label>
            <Input id="email" name="email" type="email" required placeholder="voce@email.com" />
          </div>
          <div>
            <label className="block text-sm mb-1" htmlFor="message">Mensagem</label>
            <Textarea id="message" name="message" required placeholder="Como posso ajudar?" />
          </div>
          <div className="flex items-center gap-3">
            <Button type="submit" disabled={loading}>{loading ? "Enviando..." : "Enviar"}</Button>
            <a href="mailto:contato@exemplo.com" className="text-primary underline">Ou envie um e-mail direto</a>
          </div>
        </form>
      </section>
    </>
  );
}
