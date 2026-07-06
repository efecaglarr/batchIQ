// Theme decision: light. Quality reports and lab records are light-ground
// documents — a paper-toned page with graphite ink and one signal color reads
// as an engineering document, which is the trust register this audience uses.

import Credibility from "@/components/Credibility";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Nav from "@/components/Nav";
import Problem from "@/components/Problem";
import Reveal from "@/components/Reveal";
import SecondCta from "@/components/SecondCta";
import WhoFor from "@/components/WhoFor";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Reveal>
          <Problem />
        </Reveal>
        <Reveal>
          <HowItWorks />
        </Reveal>
        <Reveal>
          <WhoFor />
        </Reveal>
        <Reveal>
          <Credibility />
        </Reveal>
        <Reveal>
          <SecondCta />
        </Reveal>
        <Reveal>
          <Faq />
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
