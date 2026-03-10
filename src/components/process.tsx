import { MessageSquare, Palette, Code2, Rocket } from "lucide-react";

const steps = [
  {
    icon: MessageSquare,
    step: "01",
    title: "Conversa inicial",
    description:
      "Entendemos o seu negócio, seus objetivos e o que você precisa. Sem formulários intermináveis — uma conversa direta pelo WhatsApp.",
  },
  {
    icon: Palette,
    step: "02",
    title: "Design & Proposta",
    description:
      "Criamos o layout do seu site com base no que conversamos. Você aprova antes de qualquer código ser escrito.",
  },
  {
    icon: Code2,
    step: "03",
    title: "Desenvolvimento",
    description:
      "Construímos o site com tecnologia moderna, rápido e otimizado para todos os dispositivos.",
  },
  {
    icon: Rocket,
    step: "04",
    title: "Entrega & Suporte",
    description:
      "Publicamos o site e garantimos suporte após a entrega. Você acompanha tudo do início ao fim.",
  },
];

export function Process() {
  return (
    <section id="processo" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[3px] text-primary">
            Como funciona
          </span>
          <h2 className="font-heading text-3xl font-800 tracking-tight md:text-5xl">
            Do primeiro contato
            <br />
            <span className="text-muted-foreground">ao site no ar</span>
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.step}
              className="group relative rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:border-primary/20"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
                  <step.icon className="h-5 w-5" />
                </div>
                <span className="font-heading text-3xl font-800 text-border">
                  {step.step}
                </span>
              </div>

              <h3 className="mb-3 font-heading text-lg font-700">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
