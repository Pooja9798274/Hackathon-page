import logo from "../assets/log.jpeg";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-[#05070f]/90 backdrop-blur-md border-b border-white/5">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-3">

          <div className="w-11 h-11 rounded-full p-[2px]">
            <div className="w-full h-full rounded-full overflow-hidden bg-black">
              <img src={logo} alt="Logo" className="w-full h-full object-cover" />
            </div>
          </div>

          <h1 className="text-xl md:text-2xl font-bold text-[#c6a15b]">
            The Code of Clues
          </h1>

        </Link>

        {/* MENU */}
        <div className="hidden md:flex items-center gap-10 text-gray-300 font-medium">
                   <Link to="/" className="hover:text-white transition">Home</Link>

          <Link to="/about" className="hover:text-white transition">About</Link>
          <Link to="/timeline" className="hover:text-white transition">Timeline</Link>
          <Link to="/tracks" className="hover:text-white transition">Tracks</Link>
          <Link to="/rewards" className="hover:text-white transition">Rewards</Link>
          <Link to="/faqs" className="hover:text-white transition">FAQs</Link>

        </div>

        {/* CONTACT BUTTON */}
        <Link to="/footer">
          <button className="bg-gradient-to-r from-[#c6a15b] to-[#f1e0b0] px-6 py-2 rounded-lg font-semibold text-black hover:scale-105 hover:shadow-lg hover:shadow-yellow-200/20 transition">
            Contact
          </button>
        </Link>

      </div>

    </nav>
  );
}
