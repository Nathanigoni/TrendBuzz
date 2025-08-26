import { useState, useEffect } from "react"; // React hooks for state & lifecycle
import batimg from "../assets/2807263.jpg"; // Example images
import spiderman from "../assets/spiderman.jpg";
import joker from "../assets/joker.jpg";

function Hero() {
  // Array of background images
  const images = [batimg, spiderman, joker]; 
  const [currentIndex, setCurrentIndex] = useState(0); // Track which image is showing

  // Auto-scroll effect (runs every 5 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length); // Move to next image
    }, 5000);
    return () => clearInterval(interval); // Cleanup on unmount
  }, [images.length]);

  // Manual control: go forward
  const goNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  // Manual control: go backward
  const goPrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1 // Loop back if at first image
    );
  };

  return (
    <div
      // Hero background setup
      className="relative w-full h-[90vh] flex items-center justify-center text-white bg-cover bg-center transition-all duration-700"
      style={{ backgroundImage: `url(${images[currentIndex]})` }} // Dynamic background
    >
      {/* Dark overlay to improve text readability */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Main hero content */}
      <div className="relative z-10 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 font-['Eagle_Lake']">
          Featured Movie {/* Title styled with Eagle Lake font */}
        </h1>
        <p className="mb-6 text-lg md:text-xl max-w-xl mx-auto font-['Eagle_Lake']">
          Watch the latest blockbuster hits and timeless classics, all in one
          place. {/* Small description under the title */}
        </p>

        {/* Buttons section */}
        <div className="flex justify-center gap-4">
          <button className="px-6 py-3 bg-[#66FCF1] text-black rounded-xl font-semibold hover:scale-105 transition font-['Eagle_Lake']">
           Play {/* Play button */}
          </button>
          <button className="px-6 py-3 bg-gray-700/80 rounded-xl hover:scale-105 transition font-['Eagle_Lake']">
           More Info {/* Info button */}
          </button>
        </div>
      </div>

      {/* Left navigation button */}
      <button
        onClick={goPrev}
        className="absolute left-5 top-1/2 -translate-y-1/2 text-3xl bg-black/40 px-3 py-2 rounded-full hover:bg-black/70 transition"
      >
        ❮
      </button>

      {/* Right navigation button */}
      <button
        onClick={goNext}
        className="absolute right-5 top-1/2 -translate-y-1/2 text-3xl bg-black/40 px-3 py-2 rounded-full hover:bg-black/70 transition"
      >
        ❯
      </button>
    </div>
  );
}

export default Hero;
