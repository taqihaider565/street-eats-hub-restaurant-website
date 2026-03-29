import { Instagram, MessageCircle, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-card border-t border-border py-12">
    <div className="container">
      <div className="grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-display text-xl text-primary neon-glow mb-4">STREET BITES</h3>
          <p className="text-muted-foreground font-body text-sm leading-relaxed">
            Bringing the boldest flavors straight to your street. Follow the smoke, find the truck. 🔥
          </p>
        </div>
        <div>
          <h4 className="font-display text-sm text-secondary mb-4">QUICK LINKS</h4>
          <nav className="flex flex-col gap-2">
            {[
              { label: "Menu", path: "/menu" },
              { label: "Events", path: "/events" },
              { label: "Contact", path: "/contact" },
            ].map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="text-muted-foreground hover:text-primary transition-colors text-sm font-body"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div>
          <h4 className="font-display text-sm text-secondary mb-4">FOLLOW THE TRUCK</h4>
          <div className="flex gap-4">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-secondary transition-colors">
              <Instagram size={24} />
            </a>
            <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-accent transition-colors">
              <MessageCircle size={24} />
            </a>
            <a href="#" className="text-foreground hover:text-primary transition-colors">
              <MapPin size={24} />
            </a>
          </div>
        </div>
      </div>
      <div className="mt-10 pt-6 border-t border-border text-center">
        <p className="text-muted-foreground text-xs font-body">
          © 2026 Street Bites. All rights reserved. Made with 🌮 and ❤️
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
