import { Coffee } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background image with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-cafe-espresso/70 via-cafe-espresso/50 to-cafe-espresso/80" />
      </div>
      
      {/* Content */}
      <div className="container relative z-10 mx-auto flex min-h-screen flex-col items-center justify-center px-4 text-center">
        {/* Logo/Brand */}
        <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-cafe-cream/30 bg-cafe-espresso/40 px-6 py-3 backdrop-blur-sm animate-fade-in">
          <Coffee className="h-5 w-5 text-cafe-cream" />
          <span className="text-sm font-medium tracking-wider text-cafe-cream/90 uppercase">
            Est. 2024
          </span>
        </div>
        
        {/* Main heading */}
        <h1 
          className="mb-4 font-serif text-5xl font-bold leading-tight text-cafe-cream md:text-7xl lg:text-8xl animate-fade-in"
          style={{ animationDelay: "100ms" }}
        >
          Brown Cup
        </h1>
        
        {/* Tagline */}
        <p 
          className="mb-8 font-serif text-xl text-cafe-latte md:text-2xl animate-fade-in"
          style={{ animationDelay: "200ms" }}
        >
          Where Every Sip Tells a Story
        </p>
        
        {/* Subheading */}
        <p 
          className="mx-auto mb-10 max-w-xl text-base leading-relaxed text-cafe-cream/70 md:text-lg animate-fade-in"
          style={{ animationDelay: "300ms" }}
        >
          Experience the warmth of artisan coffee in a cozy atmosphere. 
          Your perfect escape from the everyday.
        </p>
        
        {/* CTA Buttons */}
        <div 
          className="flex flex-col items-center justify-center gap-4 sm:flex-row animate-fade-in"
          style={{ animationDelay: "400ms" }}
        >
          <a
            href="#menu"
            className="group inline-flex items-center gap-2 rounded-xl bg-cafe-latte px-8 py-4 font-medium text-cafe-espresso shadow-warm transition-all hover:shadow-warm-lg hover:bg-cafe-cream"
          >
            Book Now
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#menu"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-cafe-cream/30 px-8 py-4 font-medium text-cafe-cream transition-all hover:border-cafe-cream/50 hover:bg-cafe-cream/10 backdrop-blur-sm"
          >
            View Menu
          </a>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="flex flex-col items-center gap-2 text-cafe-cream/60">
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <div className="h-8 w-px bg-gradient-to-b from-cafe-cream/50 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
