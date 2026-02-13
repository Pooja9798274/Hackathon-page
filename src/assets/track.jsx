import tracksBg from "../assets/track.jpeg";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Tracks() {

  const tracks = [
    {
      title: "Healthcare",
      desc: "Build technology that improves patient care and healthcare accessibility.",
      icon: "🩺"
    },
    {
      title: "Financial Inclusion & Digital Trust",
      desc: "Create secure financial systems and trust-first fintech innovations.",
      icon: "💳"
    },
    {
      title: "Sustainable & Climate Technology",
      desc: "Develop solutions that protect the planet using AI and green innovation.",
      icon: "🌱"
    },
    {
      title: "Technology for Social Impact",
      desc: "Solve real-world community problems using ethical tech solutions.",
      icon: "🌍"
    },
    {
      title: "Smart Infrastructure & Mobility",
      desc: "Design future cities using smart transport and automation.",
      icon: "🚆"
    },
    {
      title: "Smart Education",
      desc: "Build intelligent learning platforms  to make education accessible and personalized for everyone.",
      icon: "🎓"
    }
  ];

  return (
    <motion.section
      id="tracks"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="min-h-screen text-white px-6 py-24 relative bg-cover bg-center"
      style={{ backgroundImage: `url(${tracksBg})` }}
    >

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/65"></div>

      {/* THREAD LINES */}
      <svg className="absolute inset-0 w-full h-full opacity-40 pointer-events-none">
        <line x1="25%" y1="35%" x2="60%" y2="45%" stroke="#5c1a1a" strokeWidth="2"/>
        <line x1="60%" y1="45%" x2="35%" y2="75%" stroke="#5c1a1a" strokeWidth="2"/>
        <line x1="35%" y1="75%" x2="75%" y2="70%" stroke="#5c1a1a" strokeWidth="2"/>
      </svg>

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* TITLE */}
        <h2 className="text-center text-4xl md:text-5xl font-bold text-[#e6d3a3] mb-16 tracking-wide">
          Investigation Domains
        </h2>

        <p className="text-center text-[#cbb889] max-w-2xl mx-auto mb-20">
          Select your domain. Investigate problems. Engineer the future.
        </p>

        {/* ROW 1 */}
        <div className="flex justify-center gap-20 mb-16 flex-wrap lg:flex-nowrap">
          {tracks.slice(0,3).map((track, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
            >
              <EvidenceCard track={track} index={index}/>
            </motion.div>
          ))}
        </div>

        {/* ROW 2 */}
        <div className="flex justify-center gap-20 flex-wrap">
          {tracks.slice(3,6).map((track, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: (index+3) * 0.15 }}
              viewport={{ once: true }}
            >
              <EvidenceCard track={track} index={index+3}/>
            </motion.div>
          ))}
        </div>

      </div>

    </motion.section>
  );
}


/* ================= CARD ================= */

function EvidenceCard({ track, index }) {

  const [mouse, setMouse] = useState({ x: 50, y: 50 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <div className="w-[260px] relative group">

      {/* PIN */}
      <div className="
      absolute -top-4 left-1/2 -translate-x-1/2 z-20
      transition duration-500
      group-hover:scale-125
      ">
        <div className="
        w-4 h-4 rounded-full
        bg-[#7a1c1c]
        border border-black
        shadow-xl
        group-hover:bg-[#c6a15b]
        transition
        "></div>
      </div>

      {/* CARD */}
      <div
        onMouseMove={handleMove}
        className="
        relative
        bg-[#d8c9a3]
        text-[#3b2f1c]
        border-[3px] border-[#5a4631]
        shadow-[0_25px_60px_rgba(0,0,0,0.85)]
        p-6
        rotate-[-1.2deg]
        group-hover:rotate-0
        transition-all duration-500
        sepia-[0.35]
        brightness-95
        contrast-90
        hover:-translate-y-3
        hover:shadow-[0_35px_90px_rgba(0,0,0,0.95)]
        hover:scale-[1.02]
        overflow-hidden
        "
      >

        {/* INNER SHADOW */}
        <div className="absolute inset-0 shadow-inner opacity-40 pointer-events-none"></div>

        {/* FLASHLIGHT */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-200"
          style={{
            background: `radial-gradient(circle at ${mouse.x}% ${mouse.y}%, rgba(198,161,91,0.35), transparent 45%)`
          }}
        ></div>

        {/* EDGE TINT */}
        <div className="
        absolute inset-0
        opacity-0 group-hover:opacity-100
        transition duration-500
        bg-gradient-to-br
        from-[#c6a15b]/20
        via-transparent
        to-[#5a2d0c]/20
        "></div>

        {/* HEADER */}
        <div className="relative z-10 border-b border-[#5a4631] pb-2 mb-4 text-center">
          <p className="text-[10px] tracking-[0.35em] font-bold">
            ARCHIVED EVIDENCE
          </p>
        </div>

        {/* ICON */}
        <div className="relative z-10 flex justify-center mb-4">
          <div className="text-5xl opacity-90 transition duration-500 group-hover:scale-110">
            {track.icon}
          </div>
        </div>

        {/* TITLE */}
        <h3 className="relative z-10 text-base font-bold mb-2 text-center tracking-wide transition duration-500 group-hover:text-[#2b1d0e]">
          {track.title}
        </h3>

        {/* DESC */}
        <p className="relative z-10 text-xs leading-relaxed font-semibold text-center">
          {track.desc}
        </p>

        {/* FOOTER */}
        <div className="relative z-10 mt-5 flex justify-between text-[10px] opacity-80">
          <span>File #{index + 204}</span>
          <span>Archive</span>
        </div>

      </div>

    </div>
  );
}
