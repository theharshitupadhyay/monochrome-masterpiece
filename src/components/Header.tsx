const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 mix-blend-difference">
      <nav className="container flex items-center justify-between py-6">
        <a 
          href="#hero" 
          className="text-sm font-medium uppercase tracking-widest text-primary-foreground opacity-0 animate-fade-in delay-300"
        >
          Harshit Upadhyay
        </a>
        
        <ul className="flex items-center gap-8">
          {["Work", "About", "Contact"].map((item, index) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium uppercase tracking-widest text-primary-foreground hover:opacity-60 transition-opacity duration-300 opacity-0 animate-fade-in"
                style={{ animationDelay: `${0.4 + index * 0.1}s` }}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
