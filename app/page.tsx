import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { ProudProject } from "@/components/sections/ProudProject";
import { SelectedWorks } from "@/components/sections/SelectedWorks";
import { Process } from "@/components/sections/Process";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <ProudProject />
      <SelectedWorks />
      <Process />
      <Testimonials />
      <Contact />
    </>
  );
}
