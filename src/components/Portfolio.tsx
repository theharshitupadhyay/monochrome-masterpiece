import { useEffect, useRef } from "react";

const projects = [
  {
    title: "Noir Studios",
    category: "Brand Identity",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=600&fit=crop",
  },
  {
    title: "Minimalist Co.",
    category: "Web Design",
    image: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=800&h=600&fit=crop",
  },
  {
    title: "Abstract Gallery",
    category: "Visual Identity",
    image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800&h=600&fit=crop",
  },
  {
    title: "Tech Forward",
    category: "UI/UX Design",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=600&fit=crop",
  },
  {
    title: "Monochrome",
    category: "Motion Design",
    image: "https://images.unsplash.com/photo-1557683316-973673baf926?w=800&h=600&fit=crop",
  },
  {
    title: "Editorial Plus",
    category: "Print Design",
    image: "https://images.unsplash.com/photo-1544077960-604201fe74bc?w=800&h=600&fit=crop",
  },
];

const Portfolio = () => {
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
    <section id="work" ref={sectionRef} className="py-24 md:py-32 bg-secondary">
      <div className="container">
        <h2 className="text-display font-bold uppercase text-foreground mb-12 md:mb-16 reveal">
          Portfolio
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <a
              key={project.title}
              href="#"
              className={`group block reveal stagger-${(index % 5) + 1}`}
            >
              <div className="relative overflow-hidden bg-muted aspect-[4/3]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-500" />
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-semibold text-foreground group-hover:text-muted-foreground transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground uppercase tracking-wider mt-1">
                  {project.category}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
