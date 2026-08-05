import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [indicator, setIndicator] = useState<{ x: number; w: number; visible: boolean }>({
    x: 0,
    w: 0,
    visible: false,
  });
  const navRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleEnter = (e: React.MouseEvent<HTMLLIElement>) => {
    const li = e.currentTarget;
    const parent = navRef.current;
    if (!parent) return;
    const parentRect = parent.getBoundingClientRect();
    const rect = li.getBoundingClientRect();
    setIndicator({
      x: rect.left - parentRect.left + rect.width / 2,
      w: Math.max(rect.height, 44),
      visible: true,
    });
  };

  const handleLeave = () => setIndicator((s) => ({ ...s, visible: false }));

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/70 backdrop-blur-lg" : "bg-transparent"
      }`}
    >
      <nav className="container flex items-center justify-between py-4 md:py-6">
        <a
          href="#hero"
          className="font-sans text-sm md:text-base font-bold uppercase tracking-[0.2em] text-foreground hover:text-neon transition-colors"
        >
          Harshit Upadhyay<span className="text-neon">.</span>
        </a>


        {/* Desktop Pill Nav */}
        <ul
          ref={navRef}
          onMouseLeave={handleLeave}
          className="hidden md:flex items-center gap-1 relative bg-secondary/60 backdrop-blur-md border border-border rounded-full px-2 py-1.5"
        >
          {/* Sliding circle cursor */}
          <span
            aria-hidden
            className="pointer-events-none absolute top-1/2 rounded-full bg-foreground/95 shadow-[0_0_20px_hsl(var(--glow-green)/0.55)] transition-all duration-300 ease-out"
            style={{
              left: indicator.x,
              width: indicator.w,
              height: indicator.w,
              transform: `translate(-50%, -50%) scale(${indicator.visible ? 1 : 0})`,
              opacity: indicator.visible ? 1 : 0,
            }}
          />
          {navItems.map((item) => (
            <li key={item.label} onMouseEnter={handleEnter} className="relative">
              <a
                href={item.href}
                className="relative z-10 block px-4 py-2 text-sm font-medium text-muted-foreground hover:text-background transition-colors duration-300"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-flex px-5 py-2.5 text-sm font-semibold rounded-lg bg-neon text-background hover:neon-glow hover:scale-105 transition-all duration-300"
        >
          Learn with me
        </a>

        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-background border-b border-border">
          <ul className="container py-6 space-y-4">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="block text-lg font-medium text-foreground hover:text-neon transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-4">
              <a
                href="#contact"
                className="block w-full text-center px-5 py-3 text-sm font-semibold rounded-lg bg-neon text-background"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Learn with me
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;
