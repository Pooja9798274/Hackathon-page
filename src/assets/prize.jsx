import prizeBg from "../assets/reward.jpeg";

export default function Prize() {

  const prizes = [
    {
      title: "Grand Winner",
      desc: "Awarded to the team that cracks the case with the most impactful and innovative solution.",
      icon: "🏆"
    },
    {
      title: "First Runner Up",
      desc: "For outstanding investigation, strong execution, and powerful real-world application.",
      icon: "🥈"
    },
    {
      title: "Second Runner Up",
      desc: "Recognizing exceptional creativity, technical depth, and problem-solving brilliance.",
      icon: "🥉"
    },
  ];

  return (
    <section
      className="min-h-screen text-white px-6 py-24 bg-cover bg-center relative"
      style={{ backgroundImage: `url(${prizeBg})` }}
    >

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative z-10 max-w-6xl mx-auto">

        {/* TITLE */}
        <h1 className="text-center text-5xl md:text-6xl font-bold text-[#e7d7a8] tracking-wide">
          Investigation Rewards
        </h1>

        <p className="text-center text-stone-300 max-w-2xl mx-auto mt-6 mb-20">
          Only the sharpest investigators earn their place in history.  
          Crack the case. Build the future. Claim the reward.
        </p>

        {/* PRIZE CARDS */}
        <div className="grid md:grid-cols-3 gap-10">

          {prizes.map((prize, index) => (

            <div
              key={index}
              className="
              group relative
              bg-[#0d0d0d]/70
              border border-[#c6a15b]/40
              rounded-2xl
              p-10
              text-center
              backdrop-blur-md
              transition-all duration-500
              hover:-translate-y-3
              hover:border-[#c6a15b]
              hover:shadow-[0_0_40px_rgba(198,161,91,0.35)]
              overflow-hidden
              "
            >

              {/* HOVER GOLD GLOW */}
              <div className="
              absolute inset-0 opacity-0 group-hover:opacity-100
              transition duration-500
              bg-[radial-gradient(circle_at_center,rgba(198,161,91,0.18),transparent_70%)]
              "></div>

              <div className="relative z-10">

                {/* ICON */}
                <div className="text-6xl mb-6 group-hover:scale-110 transition">
                  {prize.icon}
                </div>

                {/* TITLE */}
                <h2 className="text-2xl font-bold text-[#e7d7a8]">
                  {prize.title}
                </h2>

                {/* ⭐ TO BE ANNOUNCED */}
                <p className="text-2xl font-bold text-[#c6a15b] mt-4 tracking-wide">
                   Reward <br ></br>Be Announced

                </p>

                {/* DESC */}
                <p className="text-stone-300 mt-6 text-sm leading-relaxed">
                  {prize.desc}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}
