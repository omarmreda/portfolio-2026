import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Practice } from "@/components/practice";
import { Work } from "@/components/work";

export default function Home() {
  return (
    <div id="top">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-lime focus:px-3 focus:py-2"
      >
        Skip to work
      </a>
      <Header />
      <main>
        <Hero />
        <Work />
        <Practice />
        <About />
        <Contact />
      </main>
    </div>
  );
}
