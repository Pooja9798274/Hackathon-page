import home from "../assets/about.jpeg";
import { Typewriter } from "react-simple-typewriter";

export default function Hero() {
  return (
    <main className="min-h-screen text-white font-cinzel">

      <section
        className="
        h-screen
        bg-cover
        bg-center
        flex flex-col
        justify-between
        relative
        px-6
        py-24
        "
        style={{ backgroundImage: `url(${home})` }}
      >

        {/* ⭐ DETECTIVE DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/10"></div>

        {/* ⭐ CINEMATIC GRADIENT TINT */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-[#1a0d05]/40 to-black/90"></div>

        {/* ⭐ GOLD VINTAGE LIGHT FADE */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,161,91,0.08),transparent_70%)]"></div>

        {/* CENTER CONTENT */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center flex-1">

          {/* TITLE */}
          <h1
            className="text-4xl mt-14 md:text-7xl font-bold text-[#e7d7a8] tracking-wide drop-shadow-lg"
            style={{ animation: "glowPulse 7s infinite ease-in-out" }}
          >
            THE CODE OF CLUES
          </h1>

          <h2 className="mt-6 text-xl md:text-2xl font-bold tracking-wider text-stone-300">

  <span className="grid grid-cols-[auto_300px] items-center justify-center gap-2">

    {/* FIXED TEXT */}
    <span className="whitespace-nowrap text-right">
      THE DIGITAL
    </span>

    {/* TYPEWRITER FIXED BOX */}
    <span
      className="
      w-[300px]
      text-left
      bg-gradient-to-r
      from-[#e7d7a8]
      via-[#c6a15b]
      to-[#e7d7a8]
      bg-clip-text
      text-transparent
      "
    >
      <Typewriter
        words={["CASE FILE HACKATHON"]}
        loop={0}
        cursor
        cursorStyle="|"
        typeSpeed={70}
        deleteSpeed={50}
        delaySpeed={2000}
      />
    </span>

  </span>

</h2>

  

          {/* TAGLINE */}
          <p className="mt-8 max-w-2xl text-stone-300 text-lg leading-relaxed">
            Step into the role of a modern tech detective.
            Uncover hidden patterns. Investigate real-world challenges.
            Build solutions that change lives.
            The future isn’t waiting to be discovered — it’s waiting to be built by you.
          </p>

        </div>

        {/* BUTTONS */}
        <div className="relative z-10 flex justify-center gap-6 pb-8">

          {/* REGISTER */}
         <a
  href="https://your-register-link.com"
  target="_blank"
  rel="noopener noreferrer"
  className="
  bg-gradient-to-r
  from-[#c6a15b]
  to-[#a67c2d]
  text-black
  px-8 py-3
  rounded-lg
  font-semibold
  shadow-lg
  hover:scale-105
  hover:shadow-[#c6a15b]/40
  transition
  duration-300
  inline-block
  "
>
  Register Now
</a>

          {/* EXPLORE */}
          <button
            className="
            border border-[#c6a15b]
            text-[#e7d7a8]
            px-8 py-3
            rounded-lg
            font-semibold
            hover:bg-[#c6a15b]/10
            hover:shadow-lg
            transition
            "
          >
            Explore
          </button>

        </div>

      </section>

    </main>
  );
}
