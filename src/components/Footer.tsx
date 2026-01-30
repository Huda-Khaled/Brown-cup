import { Coffee, Instagram, Facebook, Twitter, MapPin, Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-cafe-mocha text-cafe-cream">
      <div className="container mx-auto px-4 py-16">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-4 flex items-center gap-3">
              <Coffee className="h-8 w-8 text-cafe-latte" />
              <span className="font-serif text-2xl font-bold">Brown Cup</span>
            </div>
            <p className="text-sm leading-relaxed text-cafe-cream/70">
              Serving happiness in every cup since 2024. Your cozy escape for
              the perfect coffee experience.
            </p>
          </div>

          {/* Hours */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold text-cafe-latte">
              Hours
            </h3>
            <div className="space-y-2 text-sm text-cafe-cream/70">
              <p>Monday - Friday: 7am - 8pm</p>
              <p>Saturday: 8am - 9pm</p>
              <p>Sunday: 8am - 6pm</p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold text-cafe-latte">
              Contact
            </h3>
            <div className="space-y-3 text-sm text-cafe-cream/70">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-cafe-latte" />
                 Coffee 
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-cafe-latte" />
                browncup@gmail.com
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-cafe-latte" />
                0452963327
              </p>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold text-cafe-latte">
              Connect
            </h3>
            <p className="mb-4 text-sm text-cafe-cream/70">
              Follow us for daily specials and cozy vibes
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="rounded-full bg-cafe-cream/10 p-3 transition-all hover:bg-cafe-latte/30 hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="rounded-full bg-cafe-cream/10 p-3 transition-all hover:bg-cafe-latte/30 hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="rounded-full bg-cafe-cream/10 p-3 transition-all hover:bg-cafe-latte/30 hover:scale-110"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-cafe-cream/10 pt-8 text-center text-sm text-cafe-cream/50">
          <p>
            © 2024 Brown Cup. All rights reserved. Crafted with ☕ and love.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
