import { useEffect, useRef, useState } from "react";
import { ExternalLink, Play, ArrowRight } from "lucide-react";
import lectureThumb from "@/assets/lecture-series-thumbnail.jpg.asset.json";

type ProjectType = "shorts" | "longform" | "thumbnail";

interface Project {
  id: number;
  title: string;
  type: ProjectType;
  thumbnail: string;
  youtubeUrl?: string;
  behanceUrl?: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Tech Review Short",
    type: "shorts",
    thumbnail: "/placeholder.svg",
    youtubeUrl: "#",
  },
  {
    id: 2,
    title: "Gaming Highlights",
    type: "shorts",
    thumbnail: "/placeholder.svg",
    youtubeUrl: "#",
  },
  {
    id: 3,
    title: "Documentary Edit",
    type: "longform",
    thumbnail: "/placeholder.svg",
    youtubeUrl: "#",
  },
  {
    id: 4,
    title: "Product Launch Video",
    type: "longform",
    thumbnail: "/placeholder.svg",
    youtubeUrl: "#",
  },
  {
    id: 5,
    title: "Lecture Series Thumbnail",
    type: "thumbnail",
    thumbnail: lectureThumb.url,
    behanceUrl: "#",
  },
  {
    id: 6,
    title: "YouTube Thumbnail Series",
    type: "thumbnail",
    thumbnail: "/placeholder.svg",
    behanceUrl: "#",
  },
  {
    id: 7,
    title: "Motivation Short",
    type: "shorts",
    thumbnail: "/placeholder.svg",
    youtubeUrl: "#",
  },
  {
    id: 8,
    title: "Brand Story Video",
    type: "longform",
    thumbnail: "/placeholder.svg",
    youtubeUrl: "#",
  },
];

const typeLabels: Record<ProjectType, { label: string; color: string }> = {
  shorts: { label: "Shorts", color: "bg-red-500/20 text-red-400 border-red-500/30" },
  longform: { label: "Long-form", color: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
  thumbnail: { label: "Thumbnail", color: "bg-neon/20 text-neon border-neon/30" },
};

const filters: { value: ProjectType | "all"; label: string }[] = [
  { value: "all", label: "All Work" },
  { value: "shorts", label: "Shorts" },
  { value: "longform", label: "Long-form" },
  { value: "thumbnail", label: "Thumbnails" },
];

const Portfolio = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState<ProjectType | "all">("all");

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

  const filteredProjects = activeFilter === "all" 
    ? projects 
    : projects.filter(p => p.type === activeFilter);

  return (
    <section id="work" ref={sectionRef} className="py-24 md:py-32 bg-secondary/20">
      <div className="container">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p 
              className={`text-sm uppercase tracking-[0.2em] text-neon mb-4 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              Portfolio
            </p>
            <h2 
              className={`text-display font-bold transition-all duration-700 delay-100 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              Selected <span className="text-neon">Work</span>
            </h2>
          </div>
          
          {/* Filters */}
          <div 
            className={`flex flex-wrap gap-2 transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`px-4 py-2 text-sm font-medium rounded-lg border transition-all duration-300 ${
                  activeFilter === filter.value
                    ? "bg-neon text-background border-neon"
                    : "bg-transparent text-muted-foreground border-border hover:border-neon hover:text-neon"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
        
        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className={`group relative rounded-xl overflow-hidden bg-card border border-border card-glow transition-all duration-700 ${
                isVisible 
                  ? "opacity-100 translate-y-0" 
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${(index + 3) * 50}ms` }}
            >
              {/* Thumbnail */}
              <div className="aspect-video relative overflow-hidden bg-secondary">
                {/* Loading scan: blue + orange bars before preview reveals */}
                <div className="thumb-loader" />
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                  {project.youtubeUrl && (
                    <a
                      href={project.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-full bg-red-600 text-white hover:bg-red-500 transition-colors"
                    >
                      <Play className="w-5 h-5" />
                    </a>
                  )}
                  {project.behanceUrl && (
                    <a
                      href={project.behanceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-full bg-blue-500 text-white hover:bg-blue-400 transition-colors"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  )}
                </div>
                
                {/* Type Badge */}
                <div className="absolute top-3 left-3">
                  <span className={`px-3 py-1 text-xs font-medium rounded-full border ${typeLabels[project.type].color}`}>
                    {typeLabels[project.type].label}
                  </span>
                </div>
              </div>
              
              {/* Info */}
              <div className="p-4">
                <h3 className="font-medium text-foreground group-hover:text-neon transition-colors">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
        
        {/* View More CTA */}
        <div
          className={`flex justify-center mt-14 transition-all duration-700 delay-500 ${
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

        <p className="text-center text-muted-foreground mt-8 text-sm">
          More projects available upon request.
        </p>
      </div>
    </section>
  );
};

export default Portfolio;