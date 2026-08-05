import { ArrowRight, Play } from "lucide-react";

const floatingStats = [
  { value: "170+", label: "Videos Edited" },
  { value: "75+", label: "Thumbnails" },
  { value: "15+", label: "Creators" },
];

const line1 = ["Turning", "raw", "footage"];
const line2 = ["into", "gold."];
const accents = new Set(["raw", "gold."]);

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  let wordIndex = 0;
  const nextDelay = () => `${0.25 + wordIndex++ * 0.09}s`;

  const renderWord = (word: string) => (
    <span
      key={`${word}-${wordIndex}`}
      className={`hero-word ${accents.has(word) ? "text-neon" : ""}`}
      style={{ animationDelay: nextDelay() }}
    >
      {word}
      {"\u00A0"}
    </span>
  );

  return (
    <section
      id="hero"
      className="min-h-[88vh] bg-background text-foreground flex flex-col justify-center relative overflow-hidden"
    >
      {/* Soft red light + grid backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,hsl(var(--neon)/0.12)_0%,transparent_60%)]" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
      </div>

      <div className="container relative z-10 pt-28 pb-14 md:pt-32 md:pb-16">
        <div className="flex flex-col items-center text-center gap-8 md:gap-10">
          {/* Name */}
          <p
            className="hero-word font-sans text-xs md:text-sm font-semibold uppercase tracking-[0.42em] text-foreground"
            style={{ animationDelay: "0s" }}
          >
            Harshit Upadhyay
          </p>

          {/* Role line */}
          <p
            className="hero-word font-sans text-[10px] md:text-xs uppercase tracking-[0.3em] text-muted-foreground -mt-4 md:-mt-6"
            style={{ animationDelay: "0.12s" }}
          >
            Video Editor · Graphic Designer · Content Strategist
          </p>

          {/* Massive headline */}
          <h1 className="max-w-6xl" style={{ fontFamily: "'Playfair Display', serif" }}>
            <span className="block italic font-black leading-[0.95] tracking-tight text-6xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[10rem]">
              {line1.map(renderWord)}
            </span>
            <span className="block italic font-black leading-[0.95] tracking-tight text-6xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[10rem]">
              {line2.map(renderWord)}
            </span>
          </h1>

          {/* Tagline */}
          <p
            className="hero-word font-sans text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed"
            style={{ animationDelay: "0.8s" }}
          >
            Data-driven edits for EdTech creators who want retention, not just views.
          </p>

          {/* CTA Buttons */}
          <div
            className="hero-word flex flex-wrap items-center justify-center gap-4"
            style={{ animationDelay: "0.95s" }}
          >
            <button
              onClick={() => scrollToSection("work")}
              className="group inline-flex items-center gap-2 px-7 py-3.5 bg-neon text-primary-foreground text-sm font-bold uppercase tracking-wider rounded hover:shadow-[0_10px_30px_-10px_hsl(var(--neon)/0.6)] hover:scale-105 active:scale-95 transition-all duration-300 font-sans"
            >
              View Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-border text-foreground text-sm font-bold uppercase tracking-wider rounded hover:border-neon hover:text-neon transition-all duration-300 font-sans"
            >
              <Play className="w-4 h-4" />
              Learn with me
            </button>
          </div>

          {/* Stats row */}
          <div
            className="hero-word grid grid-cols-3 gap-4 md:gap-8 mt-2"
            style={{ animationDelay: "1.1s" }}
          >
            {floatingStats.map((stat) => (
              <div
                key={stat.label}
                className="bg-secondary/60 border border-border rounded-lg px-4 md:px-6 py-3 md:py-4 min-w-[100px] hover:border-neon/60 transition-all duration-300"
              >
                <p className="text-2xl md:text-3xl font-black text-neon font-sans">
                  {stat.value}
                </p>
                <p className="font-sans text-[10px] uppercase tracking-wider text-muted-foreground mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
