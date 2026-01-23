import { Instagram, Linkedin, ExternalLink } from "lucide-react";

const socialLinks = [
  {
    name: "Instagram",
    url: "https://instagram.com/theharshitupadhyay",
    icon: Instagram,
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/theharshitupadhyay",
    icon: Linkedin,
  },
  {
    name: "Behance",
    url: "https://behance.net/theharshitupadhyay",
    icon: ExternalLink,
  },
];

const Footer = () => {
  return (
    <footer className="py-8 bg-card border-t border-border">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Harshit Upadhyay. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-neon transition-colors"
              >
                <link.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
          
          <p className="text-sm text-muted-foreground">
            Crafted with precision.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;