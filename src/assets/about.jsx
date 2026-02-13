import aboutBg from "../assets/home.jpeg";
import envelope from "../assets/enve.jpeg";
import { useEffect, useRef, useState } from "react";

export default function About() {

  const leftRef = useRef(null);
  const rightRef = useRef(null);

  const [leftVisible, setLeftVisible] = useState(false);
  const [rightVisible, setRightVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === leftRef.current && entry.isIntersecting) {
            setLeftVisible(true);
          }
          if (entry.target === rightRef.current && entry.isIntersecting) {
            setRightVisible(true);
          }
        });
      },
      { threshold: 0.25 }
    );

    if (leftRef.current) observer.observe(leftRef.current);
    if (rightRef.current) observer.observe(rightRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="min-h-screen bg-cover bg-center relative px-6 py-24"
      style={{ backgroundImage: `url(${aboutBg})` }}
    >

      {/* PAGE OVERLAY */}
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* TITLE */}
        <div className="text-center mb-16">

          <h1 className="text-4xl md:text-6xl font-bold text-[#f1e0b0] tracking-wide">
            Investigation Brief
          </h1>

          <p className="mt-6 max-w-2xl mx-auto text-stone-300 text-lg leading-relaxed">
            Every case begins with a mystery.  
            The Code Of Clues is a digital investigation experience where
            technology meets curiosity and innovation becomes discovery.
          </p>

        </div>

        {/* CARDS */}
        <div className="grid md:grid-cols-2 gap-12">

          {/* LEFT CARD */}
          <div
            ref={leftRef}
            className={`
            group
            relative
            border border-[#c6a15b]/25
            rounded-2xl
            p-10
            overflow-hidden
            transition-all duration-700 ease-out
            hover:-translate-y-2
            hover:border-[#c6a15b]/60
            hover:shadow-[0_25px_80px_rgba(198,161,91,0.25)]
            ${leftVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
            `}
            style={{
              backgroundImage: `url(${aboutBg})`,
              backgroundSize: "cover",
              backgroundPosition: "center"
            }}
          >

            {/* CARD DARK OVERLAY */}
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

            {/* ⭐ ENOLA HOVER TINT */}
            <div className="
            absolute inset-0
            bg-gradient-to-br
            from-[#1a0d05]/40
            via-transparent
            to-[#c6a15b]/10
            opacity-0
            group-hover:opacity-100
            transition duration-700
            "></div>

            {/* ⭐ HOVER GLOW */}
            <div className="
            absolute inset-0
            opacity-0
            group-hover:opacity-100
            transition duration-500
            bg-[radial-gradient(circle_at_center,rgba(198,161,91,0.15),transparent_70%)]
            "></div>

            {/* CONTENT */}
            <div className="relative z-10">

              <div className="inline-block px-6 py-2 rounded-full bg-[#c6a15b]/20 text-[#f1e0b0] text-sm tracking-wide">
                Case File • Confidential
              </div>

              <h2 className="mt-6 text-3xl font-bold text-[#f1e0b0]">
                The Code Of Clues Mission
              </h2>

              <p className="mt-6 text-stone-300 leading-relaxed">
                Step into the role of a tech detective.  
                Analyze patterns, uncover hidden connections, and design
                powerful solutions to real-world challenges.
              </p>

              <p className="mt-4 text-stone-400 leading-relaxed">
                This is more than a hackathon — it is an investigation into
                the future of technology, creativity, and problem solving.
              </p>

              <div className="grid grid-cols-2 gap-8 mt-10">

                <div>
                  <h4 className="text-[#e8d39a] font-semibold">
                    Mission Duration
                  </h4>
                  <p className="text-stone-400 mt-2">
                    8 Hour Investigation Sprint
                  </p>
                </div>

                <div>
                  <h4 className="text-[#e8d39a] font-semibold">
                    Case Tracks
                  </h4>
                  <p className="text-stone-400 mt-2">
                    5 Specialized Domains
                  </p>
                </div>

              </div>

            </div>

          </div>


          {/* RIGHT CARD */}
          <div
            ref={rightRef}
            className={`
            group
            relative
            border border-[#c6a15b]/25
            rounded-2xl
            p-10
            flex flex-col items-center justify-center text-center
            overflow-hidden
            transition-all duration-700 ease-out delay-100
            hover:-translate-y-2
            hover:border-[#c6a15b]/60
            hover:shadow-[0_25px_80px_rgba(198,161,91,0.25)]
            ${rightVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
            `}
            style={{
              backgroundImage: `url(${envelope})`,
              backgroundSize: "cover",
              backgroundPosition: "center"
            }}
          >

            {/* CARD OVERLAY */}
            <div className="absolute inset-0 bg-black/30"></div>

            {/* ⭐ ENOLA HOVER TINT */}
            <div className="
            absolute inset-0
            bg-gradient-to-br
            from-[#1a0d05]/40
            via-transparent
            to-[#c6a15b]/10
            opacity-0
            group-hover:opacity-100
            transition duration-700
            "></div>

            {/* ⭐ HOVER GLOW */}
            <div className="
            absolute inset-0
            opacity-0
            group-hover:opacity-100
            transition duration-500
            bg-[radial-gradient(circle_at_center,rgba(198,161,91,0.15),transparent_70%)]
            "></div>

            {/* CONTENT */}
            <div className="relative z-10">

              <h3 className="mt-64 text-2xl font-semibold text-[#3e2108]">
                The Code Of Clues
              </h3>

              <p className="mt-3 text-black/80 ">
                Where Curiosity Becomes Discovery
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
