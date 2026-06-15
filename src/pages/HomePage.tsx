import { Hero } from "../components/Hero";
import { Marquee } from "../components/Marquee";
import { Credentials } from "../components/Credentials";
import { Pillars } from "../components/Pillars";
import { Showcase } from "../components/Showcase";
import { Signature } from "../components/Signature";
import { Testimonials } from "../components/Testimonials";
import { Journal } from "../components/Journal";
import { FAQTeaser } from "../components/FAQTeaser";
import { ContactCTA } from "../components/ContactCTA";

export function HomePage() {
  return (
    <>
      <Hero />
      <Credentials />
      <Marquee />
      <Pillars />
      <Showcase />
      <Signature />
      <Testimonials />
      <Journal />
      <FAQTeaser />
      <ContactCTA />
    </>
  );
}
