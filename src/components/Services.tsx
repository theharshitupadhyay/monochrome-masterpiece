import { useEffect, useRef } from "react";

const services = [
  {
    title: "Brand Identity & Logos",
    description: "Crafting memorable visual identities that resonate with your audience.",
  },
  {
    title: "UI/UX & Web Design",
    description: "Creating intuitive digital experiences that drive engagement.",
  },
  {
    title: "Motion & Visual Design",
    description: "Bringing brands to life through dynamic visual storytelling.",
  },
  {
    title: "Print & Digital Design",
    description: "Delivering cohesive design across all touchpoints.",
  },
];

const Services = () => {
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
    <section id="about" ref={sectionRef} className="py-24 md:py-32 bg-background">
      <div className="container">
        <div className="grid md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-4">
            <h2 className="text-display font-bold uppercase text-foreground reveal">
              What I Do
            </h2>
          </div>
          
          <div className="md:col-span-8">
            <div className="grid sm:grid-cols-2 gap-8 md:gap-12">
              {services.map((service, index) => (
                <div
                  key={service.title}
                  className={`reveal stagger-${index + 1}`}
                >
                  <h3 className="text-xl font-semibold mb-3 text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
