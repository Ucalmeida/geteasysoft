"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Check, Clock, Zap } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/constants";
import { cn } from "@/lib/utils";

const packages = [
  {
    tier: "Pacote 01",
    title: "Vitrine Digital",
    description:
      "Para negócios que precisam existir online com credibilidade.",
    price: "R$ 800",
    payment: "pagamento na entrega",
    deadline: "Entrega em até 5 dias",
    featured: false,
    badge: null,
    features: [
      "Site de 1 a 3 páginas (Home, Sobre, Contato)",
      "Design responsivo (mobile + desktop)",
      "Botão direto pro WhatsApp",
      "Integração Google Maps",
      "Formulário de contato",
      "Publicação no ar inclusa",
    ],
    whatsappMessage:
      "Olá! Tenho interesse no Pacote Vitrine Digital (R$ 800). Pode me dar mais detalhes?",
  },
  {
    tier: "Pacote 02",
    title: "Presença Completa",
    description:
      "Para quem quer aparecer no Google e converter visitantes em clientes.",
    price: "R$ 1.500",
    payment: "50% na aprovação · 50% na entrega",
    deadline: "Entrega em até 7 dias",
    featured: true,
    badge: "Mais vendido",
    features: [
      "Tudo do Pacote 01",
      "Até 5 páginas completas",
      "SEO básico (aparecer no Google)",
      "Seção de depoimentos / galeria",
      "Velocidade otimizada",
      "30 dias de suporte após entrega",
      "Domínio + hospedagem 1º ano incluso",
    ],
    whatsappMessage:
      "Olá! Tenho interesse no Pacote Presença Completa (R$ 1.500). Pode me dar mais detalhes?",
  },
  {
    tier: "Pacote 03",
    title: "Loja & Agendamento",
    description:
      "Para clínicas, salões, restaurantes ou quem vende produtos online.",
    price: "R$ 2.800",
    payment: "50% na aprovação · 50% na entrega",
    deadline: "Entrega em até 12 dias",
    featured: false,
    badge: null,
    features: [
      "Tudo do Pacote 02",
      "Catálogo de produtos ou cardápio digital",
      "Sistema de agendamento online",
      "Integração pagamento (PIX / cartão)",
      "Painel admin simples",
      "60 dias de suporte após entrega",
    ],
    whatsappMessage:
      "Olá! Tenho interesse no Pacote Loja & Agendamento (R$ 2.800). Pode me dar mais detalhes?",
  },
];

export function Services() {
  return (
    <section id="servicos" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[3px] text-primary">
            Pacotes
          </span>
          <h2 className="font-heading text-3xl font-800 tracking-tight md:text-5xl">
            Escolha o pacote ideal
            <br />
            <span className="text-muted-foreground">para o seu negócio</span>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {packages.map((pkg) => (
            <Card
              key={pkg.tier}
              className={`relative transition-all duration-300 hover:-translate-y-1 ${
                pkg.featured
                  ? "border-primary/40 bg-gradient-to-b from-card to-primary/[0.03]"
                  : "hover:border-primary/20"
              }`}
            >
              {pkg.badge && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-primary-foreground">
                  <Zap className="mr-1 h-3 w-3" />
                  {pkg.badge}
                </Badge>
              )}

              <CardHeader className="pb-4">
                <span className="text-[11px] font-bold uppercase tracking-[2.5px] text-muted-foreground">
                  {pkg.tier}
                </span>
                <CardTitle className="font-heading text-2xl font-700">
                  {pkg.title}
                </CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {pkg.description}
                </CardDescription>
              </CardHeader>

              <CardContent>
                <div className="mb-1 font-heading text-4xl font-800 text-primary">
                  {pkg.price}
                </div>
                <p className="mb-6 text-xs text-muted-foreground">
                  {pkg.payment}
                </p>

                <Separator className="mb-6" />

                <ul className="mb-8 flex flex-col gap-3">
                  {pkg.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-[13.5px] leading-snug"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mb-4 flex items-center gap-2 text-xs font-medium text-amber-400">
                  <Clock className="h-3.5 w-3.5" />
                  {pkg.deadline}
                </div>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(pkg.whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({
                      variant: pkg.featured ? "default" : "outline",
                    }),
                    "w-full rounded-full font-semibold"
                  )}
                >
                  Quero este pacote
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
