const socialLinks = [
  { name: "Instagram", url: "#" },
  { name: "Behance", url: "#" },
  { name: "LinkedIn", url: "#" },
  { name: "Dribbble", url: "#" },
];

const Footer = () => {
  return (
    <footer id="contact" className="py-16 md:py-24 bg-primary text-primary-foreground">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 md:gap-8 mb-16 md:mb-24">
          <div>
            <h2 className="text-display font-bold uppercase mb-6">
              Let's Work<br />Together
            </h2>
            <a
              href="mailto:hello@harshit.design"
              className="text-lg md:text-xl text-grey-light hover:text-primary-foreground transition-colors duration-300 underline underline-offset-4"
            >
              hello@harshit.design
            </a>
          </div>
          
          <div className="flex flex-col md:items-end justify-end">
            <div className="flex flex-wrap gap-6 md:gap-8">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  className="text-sm uppercase tracking-widest text-grey-medium hover:text-primary-foreground transition-colors duration-300"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-8 border-t border-grey-dark">
          <p className="text-sm text-grey-medium">
            © {new Date().getFullYear()} Harshit Upadhyay. All rights reserved.
          </p>
          <p className="text-sm text-grey-medium">
            Designed with precision.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
