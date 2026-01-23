import { useEffect, useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";

const highlights = [
  "Data-driven decisions over gut feelings",
  "Retention-focused editing techniques",
  "Research-backed content strategies",
  "Strategy before aesthetics",
  "Systematic approach to scaling content",
  "Direct communication, no agency overhead",
];

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 md:py-32 bg-secondary/20">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Image */}
          <div 
            className={`relative transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="relative rounded-2xl overflow-hidden border border-border">
              <img
                src="https://i.postimg.cc/fRqDz1sm/Whats-App-Image-2025-12-24-at-1-22-34-AM.jpg"
                alt="Harshit Upadhyay"
                className="w-full aspect-[4/5] object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            </div>
            
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 md:right-8 p-6 rounded-xl bg-card border border-neon/30 neon-glow-sm">
              <p className="text-3xl font-bold text-neon">3+</p>
              <p className="text-sm text-muted-foreground">Years Experience</p>
            </div>
          </div>
          
          {/* Right - Content */}
          <div>
            <p 
              className={`text-sm uppercase tracking-[0.2em] text-neon mb-4 transition-all duration-700 delay-100 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              About Me
            </p>
            
            <h2 
              className={`text-display font-bold mb-6 transition-all duration-700 delay-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              I don't just edit. I <span className="text-neon">engineer</span> content.
            </h2>
            
            <div 
              className={`space-y-4 text-lg text-muted-foreground leading-relaxed mb-8 transition-all duration-700 delay-300 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <p>
                Most editors focus on making things look good. I focus on making things 
                <span className="text-foreground font-medium"> perform</span>. Every cut, every 
                transition, every thumbnail is designed with one goal: keep viewers watching.
              </p>
              <p>
                I combine creative instincts with analytical thinking. Before I touch a single 
                frame, I study what works in your niche, analyze competitor strategies, and build 
                a content system that scales.
              </p>
            </div>
            
            {/* Highlights */}
            <div 
              className={`space-y-3 transition-all duration-700 delay-400 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              {highlights.map((item, index) => (
                <div 
                  key={item} 
                  className="flex items-center gap-3"
                  style={{ transitionDelay: `${(index + 5) * 100}ms` }}
                >
                  <CheckCircle2 className="w-5 h-5 text-neon flex-shrink-0" />
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;