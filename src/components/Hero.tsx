import { useEffect, useState } from "react";
import { ArrowRight, Play } from "lucide-react";

const HERO_PORTRAIT_URL = "https://i.postimg.cc/nLpwp3p3/Harshit-Upadhyay.png";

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
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="min-h-screen bg-background text-foreground flex flex-col justify-center relative overflow-hidden">
      {/* Deep dark base */}
      <div className="absolute inset-0 bg-background" />
      
      {/* Dramatic orange shape behind character */}
      <div className="absolute top-1/2 right-[5%] md:right-[12%] -translate-y-1/2 w-[400px] h-[500px] md:w-[600px] md:h-[700px] lg:w-[700px] lg:h-[800px]">
        {/* Main crimson/orange glow blob */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--neon)/0.55)_0%,hsl(var(--neon)/0.2)_40%,transparent_70%)] blur-3xl" />
        {/* Angular triangle-like shape suggestion */}
        <div 
          className="absolute inset-0 opacity-40"
          style={{
            background: `conic-gradient(from 180deg at 50% 50%, transparent 0deg, hsl(var(--neon)/0.6) 60deg, hsl(var(--accent-red)/0.4) 120deg, transparent 180deg)`,
            filter: 'blur(60px)',
          }}
        />
        {/* Secondary glow */}
        <div className="absolute top-0 left-1/4 w-1/2 h-full bg-[hsl(var(--neon)/0.15)] blur-[100px] rounded-full" />
      </div>

      {/* Subtle grid overlay */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(hsl(var(--neon)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--neon)) 1px, transparent 1px)`,
        backgroundSize: '80px 80px',
      }} />

      {/* Floating debris/particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-neon/20 animate-float"
            style={{
              left: `${10 + i * 12}%`,
              top: `${15 + (i % 4) * 20}%`,
              width: `${2 + (i % 3)}px`,
              height: `${2 + (i % 3)}px`,
              animationDelay: `${i * 0.7}s`,
              animationDuration: `${4 + i * 0.5}s`,
            }}
          />
        ))}
      </div>
      
      <div className="container relative z-10 pt-28 pb-12 md:pt-32 md:pb-20">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8 lg:gap-0 min-h-[80vh]">
          
          {/* LEFT: Massive stacked headline */}
          <div className="flex-1 lg:pr-4 order-2 lg:order-1 relative">
            {/* Small top label */}
            <p 
              className={`text-[10px] md:text-xs uppercase tracking-[0.25em] text-muted-foreground mb-4 md:mb-6 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              Video Editor • Graphic Designer • Content Strategist
            </p>
            
            {/* Main stacked headline */}
            <h1 
              className={`transition-all duration-700 delay-100 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[7.5rem] font-black leading-[0.9] tracking-tighter uppercase">
                TURNING
              </span>
              <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[7.5rem] font-black leading-[0.9] tracking-tighter uppercase">
                RAW
              </span>
              <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[7.5rem] font-black leading-[0.9] tracking-tighter uppercase">
                FOOTAGE
              </span>
              <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[7.5rem] font-black leading-[0.9] tracking-tighter uppercase text-neon neon-text-glow">
                INTO GOLD
              </span>
            </h1>
            
            {/* Tagline */}
            <p 
              className={`mt-5 md:mt-7 text-sm md:text-base lg:text-lg text-muted-foreground max-w-md leading-relaxed transition-all duration-700 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              Data-driven edits for EdTech creators who want retention, not just views.
            </p>
            
            {/* CTA Buttons - compact, inline style */}
            <div 
              className={`flex flex-wrap items-center gap-3 mt-7 md:mt-9 transition-all duration-700 delay-300 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
            >
              <button
                onClick={() => scrollToSection("work")}
                className="group inline-flex items-center gap-2 px-6 py-3 bg-neon text-background text-sm font-bold uppercase tracking-wider rounded hover:shadow-[0_0_30px_hsl(var(--neon)/0.5)] hover:scale-105 active:scale-95 transition-all duration-300"
              >
                View Work
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="inline-flex items-center gap-2 px-6 py-3 border border-border text-foreground text-sm font-bold uppercase tracking-wider rounded hover:border-neon hover:text-neon transition-all duration-300 bg-secondary/30 backdrop-blur"
              >
                <Play className="w-4 h-4" />
                Learn with me
              </button>
            </div>
          </div>

          {/* CENTER-RIGHT: Character image with glow */}
          <div 
            className={`order-1 lg:order-2 flex-shrink-0 relative transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <div className="relative w-72 md:w-80 lg:w-[28rem] xl:w-[32rem]">
              {/* Ambient glow behind image */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[40%] w-[85%] h-[90%] bg-[radial-gradient(ellipse_at_center,hsl(var(--neon)/0.35)_0%,transparent_70%)] blur-3xl pointer-events-none" />
              
              <img
                src={HERO_PORTRAIT_URL}
                alt="Harshit Upadhyay"
                className="relative w-full h-auto object-contain drop-shadow-[0_20px_60px_hsl(var(--neon)/0.25)]"
              />
            </div>
          </div>

          {/* FAR RIGHT: Floating stat cards */}
          <div 
            className={`hidden xl:flex flex-col gap-4 flex-shrink-0 order-3 ml-8 transition-all duration-1000 delay-500 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            {floatingStats.map((stat, i) => (
              <div 
                key={stat.label}
                className="bg-secondary/40 backdrop-blur-md border border-border rounded-lg px-5 py-4 min-w-[140px] hover:border-neon/50 transition-all duration-300"
                style={{ transitionDelay: `${600 + i * 100}ms` }}
              >
                <p className="text-2xl font-black text-neon neon-text-glow">{stat.value}</p>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
            
            {/* Small decorative accent */}
            <div className="mt-2 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-neon animate-pulse" />
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Available for work</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom scroll indicator */}
      <div className={`absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float transition-all duration-700 delay-700 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}>
        <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-neon to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
