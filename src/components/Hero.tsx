const Hero = () => {
  const tags = ["Brand Identity", "Web Design", "Motion", "Digital Experiences"];

  return (
    <section id="hero" className="min-h-screen bg-primary text-primary-foreground flex flex-col justify-end pb-16 md:pb-24 pt-32">
      <div className="container">
        <div className="mb-8 md:mb-12">
          <p className="text-sm uppercase tracking-widest text-grey-medium opacity-0 animate-fade-in-up delay-100">
            Digital Designer
          </p>
        </div>
        
        <h1 className="text-massive font-bold uppercase opacity-0 animate-fade-in-up delay-200">
          Harshit
        </h1>
        <h1 className="text-massive font-bold uppercase opacity-0 animate-fade-in-up delay-300">
          Upadhyay
        </h1>
        
        <div className="mt-8 md:mt-16 max-w-xl">
          <p className="text-lg md:text-xl font-light leading-relaxed text-grey-light opacity-0 animate-fade-in-up delay-400">
            Designing brands and digital experiences that leave lasting impressions.
          </p>
        </div>
        
        <div className="mt-8 md:mt-12 flex flex-wrap gap-3 md:gap-4">
          {tags.map((tag, index) => (
            <span
              key={tag}
              className="text-xs uppercase tracking-widest px-4 py-2 border border-grey-dark text-grey-medium hover:border-grey-light hover:text-grey-light transition-colors duration-300 opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${0.5 + index * 0.1}s` }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
