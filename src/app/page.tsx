import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { Process } from "@/components/process";
import { Faq } from "@/components/faq";
import { Contact } from "@/components/contact";
import { Cta } from "@/components/cta";
import { Footer } from "@/components/footer";
import { WhatsappButton } from "@/components/whatsapp-button";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Process />
        <Faq />
        <Contact />
        <Cta />
      </main>
      <Footer />
      <WhatsappButton />
    </>
  );
}
