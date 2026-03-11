export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        name: "GetEasySoft",
        description:
          "Desenvolvimento web profissional. Sites modernos, rápidos e que convertem visitantes em clientes.",
        url: "https://geteasysoft.vercel.app",
        telephone: "+5579998149831",
        email: "urian.castro@gmail.com",
        address: {
          "@type": "PostalAddress",
          addressRegion: "SE",
          addressCountry: "BR",
        },
        priceRange: "R$ 800 - R$ 2.800",
        areaServed: {
          "@type": "Country",
          name: "Brasil",
        },
      },
      {
        "@type": "WebSite",
        name: "GetEasySoft",
        url: "https://geteasysoft.vercel.app",
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Quanto tempo leva para o site ficar pronto?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Depende do pacote escolhido. O Pacote Vitrine Digital fica pronto em até 5 dias, o Presença Completa em até 7 dias, e o Loja & Agendamento em até 12 dias úteis.",
            },
          },
          {
            "@type": "Question",
            name: "Preciso pagar tudo antecipado?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Não. No Pacote 01 o pagamento é na entrega. Nos pacotes 02 e 03, dividimos em 50% na aprovação do layout e 50% na entrega final.",
            },
          },
          {
            "@type": "Question",
            name: "O site vai funcionar no celular?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Sim, todos os nossos sites são 100% responsivos. Funcionam perfeitamente em celulares, tablets e computadores.",
            },
          },
          {
            "@type": "Question",
            name: "Vocês fazem manutenção depois?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Sim. Dependendo do pacote, oferecemos de 30 a 60 dias de suporte gratuito após a entrega. Depois desse período, temos planos de manutenção acessíveis.",
            },
          },
          {
            "@type": "Question",
            name: "Posso personalizar o pacote?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Claro! Os pacotes são um ponto de partida. Podemos ajustar funcionalidades e escopo de acordo com a sua necessidade.",
            },
          },
          {
            "@type": "Question",
            name: "Vocês cuidam do domínio e da hospedagem?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Sim. No Pacote 02 e 03, o domínio e a hospedagem do primeiro ano já estão inclusos. No Pacote 01, orientamos você na contratação.",
            },
          },
        ],
      },
      {
        "@type": "ItemList",
        name: "Pacotes de Desenvolvimento Web",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            item: {
              "@type": "Service",
              name: "Vitrine Digital",
              description:
                "Site de 1 a 3 páginas com design responsivo, WhatsApp, Google Maps e formulário de contato.",
              offers: {
                "@type": "Offer",
                price: "800",
                priceCurrency: "BRL",
              },
            },
          },
          {
            "@type": "ListItem",
            position: 2,
            item: {
              "@type": "Service",
              name: "Presença Completa",
              description:
                "Até 5 páginas com SEO básico, depoimentos, velocidade otimizada, domínio e hospedagem inclusos.",
              offers: {
                "@type": "Offer",
                price: "1500",
                priceCurrency: "BRL",
              },
            },
          },
          {
            "@type": "ListItem",
            position: 3,
            item: {
              "@type": "Service",
              name: "Loja & Agendamento",
              description:
                "Catálogo de produtos, agendamento online, integração de pagamento e painel admin.",
              offers: {
                "@type": "Offer",
                price: "2800",
                priceCurrency: "BRL",
              },
            },
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
