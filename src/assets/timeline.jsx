import timeee from "../assets/timeee.jpeg";
import card from "../assets/newspaper.jpeg";
import { useEffect, useRef, useState } from "react";

export default function EventTimeline() {

  const containerRef = useRef(null);
  const [visible, setVisible] = useState(false);

  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  // ⭐ ICONS PER PHASE
  const icons = ["🗂️", "🔍", "💻", "🧠", "🏆"];

  const phases = [
    {
      title: "Phase 1 — Registration",
      date: "15 Feb – 8 March",
      details: ["Registration window open for all teams"],
    },
    {
      title: "Phase 2 — Problem + Solution Blueprint",
      date: "9 March – 22 March",
      details: [
        "9–11 March: Submission window open",
        "12–13 March: Internal project shortlisting",
        "14–20 March: Mentor evaluation and shortlisting",
        "22 March: Round 1 results announcement",
      ],
    },
    {
      title: "Phase 3 — Prototype Pitch",
      date: "28 March – 29 March",
      details: [
        "28 March: Online Pitch Evaluation",
        "29 March: Round 2 Results",
      ],
    },
    {
      title: "Phase 4 — Mentorship Session",
      date: "4 April",
      details: ["Mentorship for Top 25 Teams"],
    },
    {
      title: "Phase 5 — Grand Finale",
      date: "11 April",
      details: ["Offline Hackathon — Final Investigation"],
    },
  ];

  return (
    <section
      ref={containerRef}
      className="min-h-screen text-white px-6 py-18 relative bg-cover bg-no-repeat"
      style={{ backgroundImage: `url(${timeee})` }}
    >

      <div className="absolute inset-0 bg-black/30"></div>

      <div className="relative z-10">

        <h2 className="text-center text-5xl mb-35 text-[#e7d7a8] tracking-wide font-bold">
          Investigation Timeline
        </h2>

        <div className="relative max-w-5xl mx-auto">

          {/* ⭐ INVESTIGATION THREAD LINE */}
          <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2">
            <div className="
              relative h-full w-[6px]
              bg-gradient-to-b
              from-[#3b0f0f]
              via-[#7a1c1c]
              to-[#c6a15b]
              shadow-[0_0_18px_rgba(198,161,91,0.4)]
            "></div>

            <div className="
              absolute inset-0 w-[6px]
              bg-gradient-to-b
              from-transparent
              via-[#c6a15b]/40
              to-transparent
              animate-pulse
              opacity-40
            "></div>
          </div>

          <div className="space-y-1">

            {phases.map((phase, index) => (

              <div
                key={index}
                className={`
                relative flex
                ${index % 2 === 0 ? "justify-start" : "justify-end"}
                transition-all duration-700
                ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
                ${index === phases.length - 1 ? "mb-20" : ""}
                `}
                style={{ transitionDelay: `${index * 120}ms` }}
              >

                {/* CARD */}
                <div className="w-200 md:w-[44%]">

                  <div
                    onMouseMove={handleMouseMove}
                    className="
                    group relative
                    text-[#2e2618]
                    border border-[#8a7a58]
                    shadow-[0_15px_40px_rgba(0,0,0,0.7)]
                    p-8 overflow-hidden
                    transition-all duration-500
                    hover:-translate-y-2
                    hover:shadow-[0_25px_70px_rgba(0,0,0,0.9)]
                    hover:scale-[1.01]
                    hover:ring-1 hover:ring-[#c6a15b]/40
                    "
                    style={{
                      backgroundImage: `url(${card})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      fontFamily: "Libre Baskerville, serif"
                    }}
                  >

                    <div className="absolute inset-0 bg-[#efe2c4]/10 backdrop-blur-[1px]"></div>

                    {/* FLASHLIGHT */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-200"
                      style={{
                        background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, rgba(241,224,176,0.35), transparent 45%)`
                      }}
                    ></div>

                    <div className="relative z-10 pl-6">

                      <div className="border-b border-[#8a7a58] pb-5 mb-1">
                        <h3 className="text-2xl font-bold tracking-wide">
                          {phase.title}
                        </h3>
                        <p className="text-xs mt-2 tracking-widest opacity-70">
                          {phase.date}
                        </p>
                      </div>

                      <ul className="space-x-7 text-sm leading-relaxed">
                        {phase.details.map((item, i) => (
                          <li key={i}>• {item}</li>
                        ))}
                      </ul>

                      <div className="mt-2 text-[10px] opacity-60 border-t pt-3 border-[#8a7a58]">
                        London Morning Edition — Investigation Bureau
                      </div>

                    </div>

                  </div>

                </div>

                {/* ⭐ ICON NODE */}
                <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center">

               

                  {/* ICON HOLDER */}
                  <div className="
                    relative z-10
                    w-10 h-10 rounded-full
                    bg-gradient-to-br
                    from-[#1a0d05]
                    to-[#7a1c1c]
                   
                    flex items-center justify-center
                    shadow-[0_0_15px_rgba(198,161,91,0.5)]
                  ">
                    <span className="text-lg">{icons[index]}</span>
                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}
