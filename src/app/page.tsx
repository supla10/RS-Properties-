import { Nav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { Marquee } from "@/components/site/ui";
import { Properties } from "@/components/site/properties";
import { About } from "@/components/site/about";
import { Localities } from "@/components/site/localities";
import { Process } from "@/components/site/process";
import { Testimonials } from "@/components/site/testimonials";
import { Follow } from "@/components/site/follow";
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";
import { FloatingCta } from "@/components/site/floating-cta";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip">
      <Nav />
      <Hero />
      <Marquee
        items={[
          "RERA-compliant guidance",
          "250+ families guided home",
          "Ambernath · Badlapur · Kalyan",
          "Home-loan assistance",
          "Trusted channel partners since 2016",
          "Zero-pressure advice",
        ]}
      />
      <Properties />
      <About />
      <Localities />
      <Process />
      <Testimonials />
      <Follow />
      <Contact />
      <Footer />
      <FloatingCta />
    </main>
  );
}
