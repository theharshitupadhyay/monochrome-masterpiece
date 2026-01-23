import { useEffect, useState } from "react";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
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
      
      {/* Neon glow orb */}
      <div className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] bg-neon/5 rounded-full blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 -left-1/4 w-[400px] h-[400px] bg-neon/3 rounded-full blur-[100px]" />
      
      <div className="container relative z-10 pt-32 pb-20 md:pb-32">
        <div className="max-w-5xl">
          {/* Subtitle */}
          <p 
            className={`text-sm md:text-base uppercase tracking-[0.2em] text-neon mb-6 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Video Editor • Graphic Designer • Content Strategist
          </p>
          
          {/* Main Headline */}
          <h1 
            className={`text-massive font-bold leading-tight mb-8 transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            I turn <span className="text-neon neon-text-glow">raw footage</span> into{" "}
            <span className="gradient-text">high-retention</span> content.
          </h1>
          
          {/* Description */}
          <p 
            className={`text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            From one-off edits to complete content systems — I help creators 
            and brands cut through the noise with data-driven, retention-focused video.
          </p>
          
          {/* CTA Buttons */}
          <div 
            className={`flex flex-wrap gap-4 transition-all duration-700 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <button
              onClick={() => scrollToSection("work")}
              className="group px-8 py-4 bg-neon text-background font-semibold rounded-lg neon-glow-sm hover:neon-glow transition-all duration-300"
            >
              View My Work
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="px-8 py-4 border border-border text-foreground font-semibold rounded-lg hover:border-neon hover:text-neon transition-all duration-300"
            >
              Hire Me
            </button>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float">
        <span className="text-xs uppercase tracking-widest text-muted-foreground">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-neon to-transparent" />
      </div>
    </section>
  );
};

export default Hero;