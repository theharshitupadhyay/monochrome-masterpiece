import { useEffect, useRef, useState } from "react";
import { ArrowRight, Play } from "lucide-react";
import lectureThumb from "@/assets/lecture-series-thumbnail.jpg.asset.json";

type Category = "Instagram Carousel" | "Brand Campaign" | "Social Campaign" | "Video Edit";

interface Project {
  id: number;
  title: string;
  category: Category;
  description: string;
  thumbnail: string;
  /** YouTube id — enables hover/tap video preview */
  videoId?: string;
  href?: string;
}

const yt = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;

const projects: Project[] = [
  {
    id: 1,
    title: "Lecture Series Launch",
    category: "Brand Campaign",
    description: "Full visual identity and thumbnail system for a 40-part EdTech series.",
    thumbnail: lectureThumb.url,
  },
  {
    id: 2,
    title: "Retention-First Showreel",
    category: "Video Edit",
    description: "Hook-driven pacing built to hold viewers past the 60-second mark.",
    thumbnail: yt("9RZlHa7LHWg"),
    videoId: "9RZlHa7LHWg",
  },
  {
    id: 3,
    title: "Exam Prep Carousel",
    category: "Instagram Carousel",
    description: "Ten-slide swipe format that turned study tips into daily saves.",
    thumbnail: lectureThumb.url,
  },
  {
    id: 4,
    title: "Creator Growth Sprint",
    category: "Social Campaign",
    description: "A month of shorts, covers and captions planned around one funnel.",
    thumbnail: yt("9RZlHa7LHWg"),
    videoId: "9RZlHa7LHWg",
  },
  {
    id: 5,
    title: "Course Launch Promo",
    category: "Brand Campaign",
    description: "Teaser film plus matching ad creatives for a paid cohort launch.",
    thumbnail: yt("9RZlHa7LHWg"),
    videoId: "9RZlHa7LHWg",
  },
  {
    id: 6,
    title: "Concept Breakdown Slides",
    category: "Instagram Carousel",
    description: "Dense topics rebuilt as clean, scroll-stopping carousel frames.",
    thumbnail: lectureThumb.url,
  },
];

const filters: (Category | "All Work")[] = [
  "All Work",
  "Instagram Carousel",
  "Brand Campaign",
  "Social Campaign",
  "Video Edit",
];

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const [playing, setPlaying] = useState(false);

  return (
    <article
      className="project-card group relative rounded-2xl overflow-hidden bg-card border border-border"
      style={{ animationDelay: `${index * 60}ms` }}
      onMouseEnter={() => project.videoId && setPlaying(true)}
      onMouseLeave={() => setPlaying(false)}
      onClick={() => project.videoId && setPlaying((p) => !p)}
    >
      <div className="aspect-video relative overflow-hidden bg-secondary">
        <div className="thumb-loader" />
        <img
          src={project.thumbnail}
          alt={`${project.title} — ${project.category}`}
          loading="lazy"
          decoding="async"
          className={`w-full h-full object-cover transition-all duration-700 ${
            playing ? "opacity-0 scale-105" : "opacity-100 group-hover:scale-[1.04]"
          }`}
        />

        {project.videoId && playing && (
          <iframe
            className="absolute inset-0 w-full h-full animate-fade-in"
            src={`https://www.youtube.com/embed/${project.videoId}?autoplay=1&mute=1&loop=1&controls=0&playsinline=1&modestbranding=1&rel=0&playlist=${project.videoId}`}
            title={project.title}
            allow="autoplay; encrypted-media"
            frameBorder={0}
          />
        )}

        {project.videoId && !playing && (
          <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="p-3.5 rounded-full bg-background/70 backdrop-blur border border-white/20 text-foreground md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
              <Play className="w-5 h-5" />
            </span>
          </span>
        )}

        <span className="absolute top-3 left-3 px-3 py-1 text-[11px] font-medium tracking-wide rounded-full border border-neon/30 bg-neon/15 text-neon backdrop-blur">
          {project.category}
        </span>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-semibold text-foreground group-hover:text-neon transition-colors">
          {project.title}
        </h3>
        <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
          {project.description}
        </p>
      </div>
    </article>
  );
};

const Portfolio = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState<Category | "All Work">("All Work");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setIsVisible(true)),
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const filtered =
    activeFilter === "All Work"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="work" ref={sectionRef} className="py-20 md:py-28 bg-secondary/20">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
          <h2
            className={`text-display font-bold transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Recent <span className="text-neon">Projects</span>
          </h2>

          <div
            className={`flex flex-wrap gap-2 transition-all duration-700 delay-150 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 text-sm font-medium rounded-full border transition-all duration-300 ${
                  activeFilter === filter
                    ? "bg-neon text-background border-neon"
                    : "bg-transparent text-muted-foreground border-border hover:border-neon hover:text-neon"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, index) => (
            <div
              key={project.id}
              className={`transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${(index + 2) * 60}ms` }}
            >
              <ProjectCard project={project} index={index} />
            </div>
          ))}
        </div>

        <div
          className={`flex justify-center mt-12 transition-all duration-700 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <a
            href="https://www.behance.net/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-running-outline group"
          >
            <span>View More Work</span>
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
