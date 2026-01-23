import { useEffect, useRef, useState } from "react";

const Clients = () => {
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
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-background border-y border-border">
      <div className="container">
        <div className="max-w-4xl mx-auto text-center">
          <p 
            className={`text-sm uppercase tracking-[0.2em] text-neon mb-6 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Collaboration
          </p>
          
          <h2 
            className={`text-display font-bold mb-8 transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            I work with <span className="text-neon">individual creators</span>, not just brands.
          </h2>
          
          <p 
            className={`text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            From one-off edits to long-term content systems — I've helped creators build 
            their visual identity and scale their content production.
          </p>
          
          {/* Animated line */}
          <div 
            className={`mt-12 flex justify-center transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-neon to-transparent animate-shimmer" />
          </div>
          
          {/* Client image */}
          <div 
            className={`mt-12 transition-all duration-700 delay-400 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <img
              src="https://i.postimg.cc/XqV3sW3F/Artboard-8-3x-20.jpg"
              alt="Creators and brands I've worked with"
              className="w-full max-w-4xl mx-auto rounded-xl border border-border"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clients;