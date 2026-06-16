import { useEffect, useRef, useState } from "react";
import { Star } from "lucide-react";

const testimonials = [
  {
    flag: "🇨🇦",
    name: "VIEWMOUNT Estate",
    location: "Coldstream, British Columbia, Canada",
    quote: "Fast, great design, overall great experience.",
  },
  {
    flag: "🇹🇩",
    name: "Azami Construction",
    location: "N'Djamena, Chad",
    quote:
      "Excellent designer that pays attention to details. Highly recommend his services.",
  },
  {
    flag: "🇮🇳",
    name: "Imran K.",
    location: "Bengaluru, Karnataka, India",
    quote:
      "Very supportive and passionate designer. Delivered quality work and maintained great communication throughout the project.",
  },
];

const Testimonials = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setIsVisible(true);
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="py-24 md:py-32 bg-background relative overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-14 md:mb-20">
          <p
            className={`text-sm uppercase tracking-[0.2em] text-neon mb-4 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Testimonials
          </p>
          <h2
            className={`text-display font-bold transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Trusted by clients <span className="text-neon">worldwide</span>.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`relative p-7 rounded-2xl bg-card/40 border border-border backdrop-blur transition-all duration-700 hover:border-neon/50 hover:-translate-y-1 card-glow ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${150 + i * 120}ms` }}
            >
              <div className="flex items-center gap-1 mb-4 text-neon">
                {[...Array(5)].map((_, s) => (
                  <Star key={s} className="w-4 h-4 fill-current" />
                ))}
              </div>

              <p className="text-foreground/90 leading-relaxed mb-6">
                “{t.quote}”
              </p>

              <div className="pt-4 border-t border-border/60">
                <p className="font-semibold text-foreground flex items-center gap-2">
                  <span className="text-xl leading-none">{t.flag}</span>
                  <span>{t.name}</span>
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {t.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
