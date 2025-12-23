import { useEffect, useRef } from "react";

const Clients = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el) => {
              el.classList.add("visible");
            });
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
    <section ref={sectionRef} className="py-24 md:py-32 bg-background border-t border-border">
      <div className="container">
        <h2 className="text-display font-bold uppercase text-foreground mb-12 md:mb-16 reveal">
          Working With
        </h2>
        
        <div className="reveal stagger-1">
          <img
            src="https://i.postimg.cc/XqV3sW3F/Artboard-8-3x-20.jpg"
            alt="Clients and brands I've worked with"
            className="w-full max-w-4xl mx-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default Clients;
