import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

type Project = {
  id: string;
  title: string;
  category: "YouTube Video" | "Instagram Post";
  href: string;
  youtubeId?: string;
};

const projects: Project[] = [
  { id: "qZWrleQ20DY", title: "YouTube Video 01", category: "YouTube Video", href: "https://youtu.be/qZWrleQ20DY?si=eJQizaWwE9JSBcas", youtubeId: "qZWrleQ20DY" },
  { id: "LJ5BUj_hU_g", title: "YouTube Video 02", category: "YouTube Video", href: "https://youtu.be/LJ5BUj_hU_g?si=A-lyUaEIxNFpYlCv", youtubeId: "LJ5BUj_hU_g" },
  { id: "Qgw4ZaVC2l4", title: "YouTube Video 03", category: "YouTube Video", href: "https://youtu.be/Qgw4ZaVC2l4?si=_U8AUK4pI1lg0haQ", youtubeId: "Qgw4ZaVC2l4" },
  { id: "Yh_sUIzyYOE", title: "YouTube Video 04", category: "YouTube Video", href: "https://youtu.be/Yh_sUIzyYOE?si=IVIu1DPwIYTAJsKT", youtubeId: "Yh_sUIzyYOE" },
  { id: "-J7TDydX9Oc", title: "YouTube Video 05", category: "YouTube Video", href: "https://youtu.be/-J7TDydX9Oc?si=CJrwuE10umYQ_3uJ", youtubeId: "-J7TDydX9Oc" },
  { id: "edKqU4maRq4", title: "YouTube Video 06", category: "YouTube Video", href: "https://youtu.be/edKqU4maRq4?si=baBZ0VLr4qGztj0T", youtubeId: "edKqU4maRq4" },
  { id: "KZ7ernVLh-M", title: "YouTube Video 07", category: "YouTube Video", href: "https://youtu.be/KZ7ernVLh-M?si=YDPFDFVBp18MQgbn", youtubeId: "KZ7ernVLh-M" },
  { id: "i4oGGyLoyoE", title: "YouTube Video 08", category: "YouTube Video", href: "https://youtu.be/i4oGGyLoyoE?si=PiRNEfSY7fWf-9Jg", youtubeId: "i4oGGyLoyoE" },
  { id: "Deg6fqrz7nY", title: "Instagram Post 01", category: "Instagram Post", href: "https://www.instagram.com/p/Deg6fqrz7nY/" },
  { id: "DeZRjq5k5Ga", title: "Instagram Post 02", category: "Instagram Post", href: "https://www.instagram.com/p/DeZRjq5k5Ga/" },
  { id: "DeMehwaCKd4", title: "Instagram Post 03", category: "Instagram Post", href: "https://www.instagram.com/p/DeMehwaCKd4/" },
  { id: "Dci7GK5zm6F", title: "Instagram Post 04", category: "Instagram Post", href: "https://www.instagram.com/p/Dci7GK5zm6F/" },
  { id: "DfpLDtFCPsr", title: "Instagram Post 05", category: "Instagram Post", href: "https://www.instagram.com/p/DfpLDtFCPsr/" },
];

const ProjectCard = ({ project }: { project: Project }) => (
  <article className="project-card group w-[min(82vw,360px)] shrink-0 snap-start overflow-hidden rounded-lg border border-border bg-card">
    <div className="relative aspect-video overflow-hidden bg-secondary">
      {project.youtubeId ? (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Play ${project.title} on YouTube`}
          className="absolute inset-0 block"
        >
          <img
            src={`https://img.youtube.com/vi/${project.youtubeId}/hqdefault.jpg`}
            alt={`${project.title} thumbnail`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span className="absolute inset-0 grid place-items-center bg-foreground/10 transition-colors group-hover:bg-foreground/20">
            <span className="grid size-12 place-items-center rounded-full bg-background/90 text-foreground shadow-md">
              <Play className="ml-0.5 size-5 fill-current" aria-hidden="true" />
            </span>
          </span>
        </a>
      ) : (
        <iframe
          src={`https://www.instagram.com/p/${project.id}/embed/`}
          title={`${project.title} Instagram post — swipe inside to view carousel slides`}
          loading="lazy"
          allow="clipboard-write; encrypted-media; picture-in-picture; web-share"
          className="absolute inset-0 h-full w-full border-0 bg-background"
        />
      )}
    </div>

    <div className="flex min-h-16 items-center justify-between gap-3 px-4 py-3">
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-foreground">{project.title}</p>
        <p className="mt-0.5 text-xs text-muted-foreground">{project.category}</p>
      </div>
      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex shrink-0 items-center gap-1 rounded-sm px-2 py-1 text-sm font-medium text-neon transition-colors hover:bg-neon/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label={`Open ${project.title}`}
      >
        Open <ExternalLink className="size-3.5" aria-hidden="true" />
      </a>
    </div>
  </article>
);

const Portfolio = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setIsVisible(true)),
      { threshold: 0.1 },
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const scrollProjects = (direction: -1 | 1) => {
    trackRef.current?.scrollBy({ left: direction * 380, behavior: "smooth" });
  };

  return (
    <section id="work" ref={sectionRef} className="overflow-hidden bg-secondary/20 py-16 md:py-24">
      <div className="container">
        <div className="mb-8 flex items-end justify-between gap-4 md:mb-10">
          <h2
            className={`text-display font-bold transition-all duration-700 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            Recent <span className="text-neon">Projects</span>
          </h2>
          <div className="flex shrink-0 gap-2">
            <Button variant="outline" size="icon" onClick={() => scrollProjects(-1)} aria-label="Scroll projects left">
              <ArrowLeft aria-hidden="true" />
            </Button>
            <Button variant="outline" size="icon" onClick={() => scrollProjects(1)} aria-label="Scroll projects right">
              <ArrowRight aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain pb-5 [scrollbar-width:thin]"
          aria-label="Project thumbnails; swipe or scroll horizontally to browse"
        >
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`transition-all duration-700 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
              style={{ transitionDelay: `${Math.min(index * 45, 360)}ms` }}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;