"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Quanto tempo leva para o site ficar pronto?",
    answer:
      "Depende do pacote escolhido. O Pacote Vitrine Digital fica pronto em até 5 dias, o Presença Completa em até 7 dias, e o Loja & Agendamento em até 12 dias úteis.",
  },
  {
    question: "Preciso pagar tudo antecipado?",
    answer:
      "Não. No Pacote 01 o pagamento é na entrega. Nos pacotes 02 e 03, dividimos em 50% na aprovação do layout e 50% na entrega final.",
  },
  {
    question: "O site vai funcionar no celular?",
    answer:
      "Sim, todos os nossos sites são 100% responsivos. Funcionam perfeitamente em celulares, tablets e computadores.",
  },
  {
    question: "Vocês fazem manutenção depois?",
    answer:
      "Sim. Dependendo do pacote, oferecemos de 30 a 60 dias de suporte gratuito após a entrega. Depois desse período, temos planos de manutenção acessíveis.",
  },
  {
    question: "Posso personalizar o pacote?",
    answer:
      "Claro! Os pacotes são um ponto de partida. Podemos ajustar funcionalidades e escopo de acordo com a sua necessidade. Basta conversar conosco.",
  },
  {
    question: "Vocês cuidam do domínio e da hospedagem?",
    answer:
      "Sim. No Pacote 02 e 03, o domínio e a hospedagem do primeiro ano já estão inclusos. No Pacote 01, orientamos você na contratação.",
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-3xl">
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[3px] text-primary">
            Dúvidas
          </span>
          <h2 className="font-heading text-3xl font-800 tracking-tight md:text-5xl">
            Perguntas
            <br />
            <span className="text-muted-foreground">frequentes</span>
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-xl border border-border bg-card transition-colors hover:border-primary/15"
            >
              <button
                className="flex w-full items-center justify-between px-6 py-5 text-left"
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <span className="pr-4 text-sm font-medium md:text-base">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === index && (
                <div id={`faq-answer-${index}`} role="region" className="px-6 pb-5">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
