import { useEffect, useState } from "react";

const HERO_PORTRAIT_URL = "https://i.postimg.cc/nLpwp3p3/Harshit-Upadhyay.png";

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
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/20" />
      
      {/* Animated neon orbs */}
      <div className="absolute top-1/4 -right-1/4 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-neon/5 rounded-full blur-[80px] md:blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 -left-1/4 w-[200px] md:w-[400px] h-[200px] md:h-[400px] bg-neon/3 rounded-full blur-[60px] md:blur-[100px]" />
      
      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-neon/30 animate-float"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3 + i * 0.5}s`,
            }}
          />
        ))}
      </div>

      {/* Grid lines background */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(hsl(var(--neon)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--neon)) 1px, transparent 1px)`,
        backgroundSize: '60px 60px',
      }} />
      
      <div className="container relative z-10 pt-32 pb-16 md:pt-40 md:pb-32">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          {/* Text content */}
          <div className="flex-1 text-center lg:text-left order-2 lg:order-1 lg:pr-8">
            {/* Subtitle */}
            <p 
              className={`text-xs md:text-sm uppercase tracking-[0.15em] md:tracking-[0.2em] text-neon mb-4 md:mb-6 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              Video Editor • Graphic Designer • Content Strategist
            </p>
            
            {/* Main Headline */}
            <h1 
              className={`text-4xl md:text-5xl lg:text-massive font-bold leading-tight mb-5 md:mb-8 transition-all duration-700 delay-100 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              I turn <span className="text-neon neon-text-glow inline-block hover:scale-110 transition-transform duration-300">raw footage</span> into{" "}
              <span className="gradient-text">high-retention</span> content.
            </h1>
            
            {/* Description */}
            <p 
              className={`text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 mb-8 md:mb-10 leading-relaxed transition-all duration-700 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              From one-off edits to complete content systems — I help creators 
              and brands cut through the noise with data-driven, retention-focused video.
            </p>
            
            {/* CTA Buttons */}
            <div 
              className={`flex flex-col sm:flex-row items-center lg:items-start gap-3 md:gap-4 transition-all duration-700 delay-300 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <button
                onClick={() => scrollToSection("work")}
                className="group w-full sm:w-auto px-8 py-4 bg-neon text-background font-semibold rounded-lg shadow-[0_0_30px_hsl(var(--neon)/0.4)] hover:shadow-[0_0_50px_hsl(var(--neon)/0.7)] hover:scale-105 active:scale-95 transition-all duration-300 relative overflow-hidden"
              >
                <span className="relative z-10">View My Work</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="w-full sm:w-auto px-8 py-4 border border-border text-foreground font-semibold rounded-lg hover:border-neon hover:text-neon hover:scale-105 active:scale-95 transition-all duration-300 bg-secondary/40 backdrop-blur"
              >
                Learn with me
              </button>
            </div>
          </div>

          {/* Profile image - mobile: above text, desktop: right side */}
          <div 
            className={`order-1 lg:order-2 flex-shrink-0 transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
            }`}
          >
            <div className="relative group">
              {/* Soft white backdrop glow to make dark figure visible on black bg */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[45%] w-[90%] h-[95%] rounded-[30%] bg-[radial-gradient(ellipse_at_center,hsl(0_0%_100%/0.18)_0%,hsl(0_0%_100%/0.05)_50%,transparent_80%)] blur-2xl pointer-events-none" />
              
              {/* Orange torus-like glow elements behind image */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] rounded-full bg-[radial-gradient(circle,hsl(var(--neon)/0.55)_0%,hsl(var(--neon)/0.15)_45%,transparent_70%)] blur-2xl animate-pulse-glow" />
              <div className="absolute top-[30%] left-[55%] -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] rounded-full border-[40px] border-[hsl(var(--neon)/0.45)] blur-2xl" />
              <div className="absolute top-[55%] left-[40%] -translate-x-1/2 -translate-y-1/2 w-[55%] h-[55%] rounded-full border-[30px] border-[hsl(var(--neon)/0.35)] blur-xl" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] rounded-full bg-[hsl(var(--neon)/0.25)] blur-[60px]" />

              <div className="relative w-80 md:w-[28rem] lg:w-[36rem] xl:w-[40rem] overflow-hidden">
                <img
                  src={HERO_PORTRAIT_URL}
                  alt="Harshit Upadhyay"
                  className="relative w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.02] drop-shadow-[0_20px_40px_hsl(var(--neon)/0.3)]"
                />
                {/* Running lines overlay hides the lower portion (pants/button) */}
                <div className="hero-bottom-lines" />
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className={`absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float transition-all duration-700 delay-500 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}>
        <span className="text-[10px] md:text-xs uppercase tracking-widest text-muted-foreground">Scroll</span>
        <div className="w-px h-8 md:h-12 bg-gradient-to-b from-neon to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
