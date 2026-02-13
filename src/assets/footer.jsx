import contact from "../assets/contact.jpeg";

export default function Footer() {
  return (

    <footer
      className="text-white relative bg-cover bg-center"
      style={{ backgroundImage: `url(${contact})` }}
    >

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-12">

        {/* BRAND */}
        <div>
          <h3 className="text-2xl font-semibold tracking-wide text-slate-100">
            Code of Clues
          </h3>

          <p className="mt-4 text-slate-100 text-sm leading-relaxed">
            Step into the world of digital investigation.  
            Solve mysteries. Build technology. Shape the future.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h4 className="text-lg font-semibold text-slate-100 mb-4">
            Case Files
          </h4>

          <ul className="space-y-2 text-slate-400 text-sm">
            <li className="hover:text-red-400 transition cursor-pointer">About</li>
            <li className="hover:text-red-400 transition cursor-pointer">Timeline</li>
            <li className="hover:text-red-400 transition cursor-pointer">Tracks</li>
            <li className="hover:text-red-400 transition cursor-pointer">Rewards</li>
            
            <li className="hover:text-red-400 transition cursor-pointer">FAQ</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="text-lg font-semibold text-slate-100 mb-4">
            Contact HQ
          </h4>

          <ul className="space-y-3 text-slate-400 text-sm">
            <li>📍  Delhi</li>
            <li>📧official.techvriksh@yahoo.com</li>
            <li>📞 +91 9876543210</li>
            <li>📞 +91 9876543211</li>
          </ul>
        </div>

        {/* WHATSAPP CTA */}
        <div>
          <h4 className="text-lg font-semibold text-slate-100 mb-4">
            Join Investigation Updates
          </h4>

          <a
            href="#"
            className="inline-block bg-green-600 hover:bg-green-500 transition px-6 py-3 rounded-xl font-medium shadow-lg"
          >
            Connect on WhatsApp
          </a>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="relative z-10 border-t border-slate-700/40 text-center text-slate-100 text-sm py-6">
        © 2025 Code of Clues Hackathon — All Rights Reserved
      </div>

    </footer>

  );
}
