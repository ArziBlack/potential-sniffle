import { useRef } from "react";
import Hero from "./sections/hero";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AboutMe from "./sections/aboutme";
import LogofolioSection from "./sections/logos";
import Profile from "./sections/profile";
import Gallery from "./sections/gallery";
import SectionHeader from "./components/section-header";

function App() {
  gsap.registerPlugin(useGSAP, ScrollTrigger);

  const containerRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const sections = gsap.utils.toArray<HTMLElement>(".card-section");

      sections.forEach((section, index) => {
        // Skip the last section since it doesn't need to stack
        if (index === sections.length - 1) return;

        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "bottom top",
          pin: true,
          pinSpacing: false,
          scrub: true,
          onUpdate: (self) => {
            // Scale down and move up as user scrolls
            const progress = self.progress;
            const scale = 1 - progress * 0.1; // Scale from 1 to 0.9
            const yOffset = progress * -50; // Move up by 50px

            gsap.to(section, {
              scale: scale,
              y: yOffset,
              transformOrigin: "center top",
              ease: "none",
              duration: 0,
            });
          },
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="relative">
      <div className="card-section sticky top-0 h-screen">
        <Hero />
      </div>
      <div className="card-section sticky top-0 h-screen">
        <img
          src="/assets/bg.png"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="card-section sticky top-0 h-screen bg-gradient-to-br from-purple-400 to-pink-500">
        <AboutMe />
      </div>
      <div className="card-section sticky top-0 h-screen bg-gradient-to-br from-purple-400 to-pink-500">
        <LogofolioSection />
      </div>
      <div className="card-section sticky top-0 h-screen bg-gradient-to-br from-purple-400 to-pink-500">
        <Profile />
      </div>
      <div className="card-section sticky top-0 h-screen bg-gradient-to-br from-purple-400 to-pink-500">
        <Gallery />
      </div>
      <div className="card-section sticky top-0 h-screen bg-gradient-to-br from-purple-400 to-pink-500">
        <SectionHeader />
      </div>
    </div>
  );
}

export default App;
