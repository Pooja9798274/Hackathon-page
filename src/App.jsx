import { Routes, Route } from "react-router-dom";
import Navbar from "./assets/navbar.jsx";
import About from "./assets/about.jsx";
import Timeline from "./assets/timeline.jsx";
import Tracks from "./assets/track.jsx";
import Prize from "./assets/prize.jsx";
import FAQ from "./assets/faqs.jsx";
import Footer from "./assets/footer.jsx";
import Home from "./assets/home.jsx"; // ⭐ FULL SCROLL PAGE

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* ⭐ Homepage = Full Scroll Site */}
        <Route path="/" element={<Home />} />

        {/* ⭐ Separate Detail Pages */}
        <Route path="/about" element={<About />} />
        <Route path="/timeline" element={<Timeline />} />
        <Route path="/tracks" element={<Tracks />} />
        <Route path="/rewards" element={<Prize />} />
        <Route path="/faqs" element={<FAQ />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
