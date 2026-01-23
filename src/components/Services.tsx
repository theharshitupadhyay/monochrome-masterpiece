import { useEffect, useRef, useState } from "react";
import { Video, Palette, Target, PenTool, BarChart3, Lightbulb } from "lucide-react";

const services = [
  {
    icon: Video,
    title: "Video Editing",
    subtitle: "Short-form & Long-form",
    description: "Retention-focused editing that keeps viewers hooked from start to finish. Cuts that pop, pacing that works.",
  },
  {
    icon: Palette,
    title: "Graphic Design",
    subtitle: "Thumbnails & Branding",
    description: "Click-worthy thumbnails and cohesive visual assets that make your content unmissable in the feed.",
  },
  {
    icon: Target,
    title: "Content Strategy",
    subtitle: "Branding & Systems",
    description: "Data-driven content planning that turns random uploads into growth machines. Strategy before aesthetics.",
  },
  {
    icon: PenTool,
    title: "Content Writing",
    subtitle: "Hooks & Scripts",
    description: "Research-backed hooks and scripts designed to stop the scroll and drive engagement.",
  },
  {
    icon: BarChart3,
    title: "Analytics & Research",
    subtitle: "Data-Driven Decisions",
    description: "Deep-dive analysis of what works in your niche. No guesswork, just insights that move metrics.",
  },
  {
    icon: Lightbulb,
    title: "Creative Direction",
    subtitle: "End-to-End Vision",
    description: "From concept to final delivery — cohesive creative vision that elevates your entire brand.",
  },
];

const Services = () => {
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
    <section id="services" ref={sectionRef} className="py-24 md:py-32 bg-background">
      <div className="container">
        {/* Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <p 
            className={`text-sm uppercase tracking-[0.2em] text-neon mb-4 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            What I Do
          </p>
          <h2 
            className={`text-display font-bold mb-6 transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Services that drive <span className="text-neon">results</span>
          </h2>
          <p 
            className={`text-lg text-muted-foreground transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Every project is backed by research, guided by data, and executed with precision. 
            No generic templates — only custom solutions built for your specific goals.
          </p>
        </div>
        
        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`group p-8 rounded-xl bg-card border border-border card-glow transition-all duration-700 ${
                isVisible 
                  ? "opacity-100 translate-y-0" 
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${(index + 3) * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-lg bg-neon/10 flex items-center justify-center mb-6 group-hover:bg-neon/20 transition-colors">
                <service.icon className="w-6 h-6 text-neon" />
              </div>
              <h3 className="text-xl font-semibold mb-1 text-foreground group-hover:text-neon transition-colors">
                {service.title}
              </h3>
              <p className="text-sm text-neon/70 mb-4">{service.subtitle}</p>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;