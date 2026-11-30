import { About } from "@/components/home/about";
import { Approach } from "@/components/home/approach";
import { ContactSection } from "@/components/home/contact-section";
import { Expertise } from "@/components/home/expertise";
import { Hero } from "@/components/home/hero";
import { Journey } from "@/components/home/journey";
import { WorkShowcase } from "@/components/home/work-showcase";

export default function Home() {
  return (
    <>
      <Hero />
      <WorkShowcase />
      <Approach />
      <Expertise />
      <About />
      <Journey />
      <ContactSection />
    </>
  );
}
