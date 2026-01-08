const Hero = () => {
  const tags = ["Brand Identity", "Web Design", "Motion", "Digital Experiences"];
  
  return (
    <section id="hero" className="min-h-screen bg-primary text-primary-foreground flex flex-col justify-center pt-24 pb-16 md:pb-24">
      <div className="container">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-8">
          {/* Left Content */}
          <div className="flex-1 lg:max-w-[60%]">
            <div className="mb-8 md:mb-12">
              <p className="text-sm uppercase tracking-widest text-grey-medium opacity-0 animate-fade-in-up delay-100">
                GRAPHIC DESIGNER & VIDEO EDITOR
              </p>
            </div>
            
            {/* Mobile Image - Above Name */}
            <div className="lg:hidden mb-6 opacity-0 animate-fade-in-up delay-150">
              <img
                src="https://i.postimg.cc/fRqDz1sm/Whats-App-Image-2025-12-24-at-1-22-34-AM.jpg"
                alt="Harshit Upadhyay - Graphic Designer & Video Editor"
                className="w-32 h-32 rounded-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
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
          
          {/* Desktop Image - Right Side */}
          <div className="hidden lg:block flex-shrink-0 lg:w-[35%] opacity-0 animate-fade-in-up delay-500">
            <div className="relative flex justify-center">
              <img
                src="https://i.postimg.cc/fRqDz1sm/Whats-App-Image-2025-12-24-at-1-22-34-AM.jpg"
                alt="Harshit Upadhyay - Graphic Designer & Video Editor"
                className="w-72 h-72 xl:w-80 xl:h-80 rounded-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;