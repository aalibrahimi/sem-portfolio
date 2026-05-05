import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Showcase } from "@/components/Showcase";
import { Capabilities } from "@/components/Capabilities";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

/**
 * Home — Sem's portfolio under the CodeWithAli umbrella.
 *
 * Structure (showcase-led, not editorial-scroll):
 *   1. Hero — short, name + role + CTAs
 *   2. Showcase — six recent projects in a bento grid
 *   3. Capabilities — what I can build, with stats
 *   4. About — who I am, three principles
 *   5. Contact — single CTA + contact links
 */

export default function HomePage() {
  return (
    <main>
      <Nav />
      <Hero />
      <Showcase />
      <Capabilities />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
