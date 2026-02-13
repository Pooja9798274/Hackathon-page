import About from "../assets/about.jsx";
import Timeline from "../assets/timeline";
import Tracks from "../assets/track";
import Prize from "../assets/prize";
import FAQ from "../assets/faqs";
import Hero from "../assets/homepage.jsx";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <Hero/>

      {/* About */}
      <section id="about">
        <About />
      </section>

      {/* Timeline */}
      <section id="timeline">
        <Timeline />
      </section>

      {/* Tracks */}
      <section id="tracks">
        <Tracks />
      </section>

      {/* Prize */}
      <section id="prize">
        <Prize />
      </section>

      {/* FAQ */}
      <section id="faq">
        <FAQ />
      </section>
    </>
  );
}
