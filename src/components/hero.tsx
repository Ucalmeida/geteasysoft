"use client";

import { buttonVariants } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-20">
      <div className="pointer-events-none absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full bg-primary/5 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 -bottom-40 h-[500px] w-[500px] rounded-full bg-purple-500/5 blur-3xl" />

      <div className="relative mx-auto max-w-4xl text-center">
        <div className="animate-fade-up mb-6 inline-block rounded-full border border-primary/25 px-4 py-1.5 text-xs font-semibold uppercase tracking-[3px] text-primary">
          Desenvolvimento Web
        </div>

        <h1 className="animate-fade-up delay-100 font-heading text-4xl font-800 leading-[1.1] tracking-tight sm:text-5xl md:text-7xl">
          Seu negócio merece
          <br />
          <span className="text-primary">presença digital</span>
          <br />
          de verdade.
        </h1>

        <p className="animate-fade-up delay-200 mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
          Criamos sites modernos, rápidos e que convertem visitantes em clientes.
          Sem enrolação, com prazo e resultado.
        </p>

        <div className="animate-fade-up delay-300 mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ size: "lg" }),
              "rounded-full px-8 text-base font-semibold"
            )}
          >
            Solicitar orçamento
            <ArrowRight className="ml-2 h-4 w-4" />
          </a>
          <a
            href="#servicos"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "rounded-full px-8 text-base"
            )}
          >
            Ver pacotes
          </a>
        </div>

        <div className="animate-fade-up delay-400 mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary" />
            Entrega rápida
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary" />
            100% responsivo
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary" />
            Suporte incluso
          </div>
        </div>
      </div>
    </section>
  );
}
