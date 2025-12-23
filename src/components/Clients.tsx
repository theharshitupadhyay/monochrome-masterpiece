import { useEffect, useRef } from "react";

const clients = [
  "Google",
  "Apple",
  "Meta",
  "Spotify",
  "Nike",
  "Adobe",
];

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
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 md:gap-12">
          {clients.map((client, index) => (
            <div
              key={client}
              className={`flex items-center justify-center reveal stagger-${(index % 5) + 1}`}
            >
              <span className="text-2xl md:text-3xl font-bold text-grey-medium hover:text-foreground transition-colors duration-300 uppercase tracking-tight">
                {client}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;
