import { useEffect, useState } from "react";
import { ArrowRight, Play } from "lucide-react";

// YouTube video ID for background (from https://youtu.be/9RZlHa7LHWg)
const YT_VIDEO_ID = "9RZlHa7LHWg";

const floatingStats = [
  { value: "170+", label: "Videos Edited" },
  { value: "75+", label: "Thumbnails" },
  { value: "15+", label: "Creators" },
];

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="min-h-screen bg-background text-foreground flex flex-col justify-center relative overflow-hidden"
      style={{ fontFamily: "'Playfair Display', serif" }}
    >
      {/* ===== YouTube video background ===== */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <iframe
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                     w-[177.77vh] h-[56.25vw] min-w-full min-h-full
                     grayscale-[35%] contrast-125 opacity-60"
          src={`https://www.youtube.com/embed/${YT_VIDEO_ID}?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&playlist=${YT_VIDEO_ID}`}
          title="Background video"
          allow="autoplay; encrypted-media"
          frameBorder={0}
        />
        {/* Dark tint + red vignette overlays */}
        <div className="absolute inset-0 bg-background/70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,hsl(var(--background))_85%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,hsl(var(--neon)/0.25)_0%,transparent_60%)]" />
      </div>

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="container relative z-10 pt-28 pb-16 md:pt-32 md:pb-24">
        <div className="flex flex-col items-center text-center gap-10 min-h-[80vh] justify-center">
          {/* Top label */}
          <p
            className={`text-[10px] md:text-xs uppercase tracking-[0.35em] text-foreground/70 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ fontFamily: "'Oswald', sans-serif", fontStyle: "italic" }}
          >
            Video Editor · Graphic Designer · Content Strategist
          </p>

          {/* Massive italic headline */}
          <h1
            className={`transition-all duration-700 delay-100 max-w-6xl ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            <span className="block italic font-black leading-[0.95] tracking-tight text-6xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[11rem]">
              Turning{" "}
              <span className="text-neon neon-text-glow">raw</span> footage
            </span>
            <span className="block italic font-black leading-[0.95] tracking-tight text-6xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[11rem]">
              into <span className="text-neon neon-text-glow">gold</span>.
            </span>
          </h1>

          {/* Tagline */}
          <p
            className={`text-base md:text-lg lg:text-xl text-foreground/75 max-w-2xl leading-relaxed italic transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Data-driven edits for EdTech creators who want retention, not just views.
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-wrap items-center justify-center gap-4 transition-all duration-700 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <button
              onClick={() => scrollToSection("work")}
              className="group inline-flex items-center gap-2 px-7 py-3.5 bg-neon text-white text-sm font-bold uppercase tracking-wider rounded hover:shadow-[0_0_30px_hsl(var(--neon)/0.7)] hover:scale-105 active:scale-95 transition-all duration-300"
              style={{ fontFamily: "'Oswald', sans-serif" }}
            >
              View Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/40 text-white text-sm font-bold uppercase tracking-wider rounded hover:border-neon hover:text-neon transition-all duration-300 bg-black/40 backdrop-blur"
              style={{ fontFamily: "'Oswald', sans-serif" }}
            >
              <Play className="w-4 h-4" />
              Learn with me
            </button>
          </div>

          {/* Floating stats row */}
          <div
            className={`grid grid-cols-3 gap-4 md:gap-8 mt-6 transition-all duration-1000 delay-500 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            {floatingStats.map((stat) => (
              <div
                key={stat.label}
                className="bg-black/50 backdrop-blur-md border border-white/15 rounded-lg px-4 md:px-6 py-3 md:py-4 min-w-[100px] hover:border-neon/60 transition-all duration-300"
              >
                <p
                  className="text-2xl md:text-3xl font-black text-neon neon-text-glow italic"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {stat.value}
                </p>
                <p
                  className="text-[10px] uppercase tracking-wider text-white/60 mt-1"
                  style={{ fontFamily: "'Oswald', sans-serif" }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <div
        className={`absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float transition-all duration-700 delay-700 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <span
          className="text-[10px] uppercase tracking-[0.3em] text-white/60 italic"
          style={{ fontFamily: "'Oswald', sans-serif" }}
        >
          Scroll
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-neon to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
