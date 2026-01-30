import { Armchair, Wifi, Heart } from "lucide-react";

const features = [
  {
    icon: Armchair,
    title: "Quiet Seating",
    description: "Relax in our comfortable, quiet corners designed for peaceful moments with your favorite brew.",
  },
  {
    icon: Wifi,
    title: "Free WiFi",
    description: "Stay connected with high-speed internet, perfect for remote work or catching up with friends online.",
  },
  {
    icon: Heart,
    title: "Cozy Atmosphere",
    description: "Experience the warmth of our carefully curated space with soft lighting and inviting décor.",
  },
];

const WhyUs = () => {
  return (
    <section id="why-us" className="relative bg-cafe-cream py-20 md:py-32">
      {/* Background decoration */}
      <div className="absolute left-0 top-0 h-full w-full bg-[radial-gradient(circle_at_30%_50%,hsl(var(--cafe-latte)/0.3),transparent_50%)]" />
      
      <div className="container relative z-10 mx-auto px-4">
        {/* Section header */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block text-sm font-medium uppercase tracking-widest text-cafe-mocha">
            Experience
          </span>
          <h2 className="mb-4 font-serif text-4xl font-bold text-cafe-espresso md:text-5xl">
            Why Choose Us
          </h2>
          <p className="mx-auto max-w-xl text-cafe-mocha">
            More than just coffee – we create moments worth savoring
          </p>
        </div>
        
        {/* Features grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
            <div 
              key={feature.title}
              className="group rounded-2xl bg-white/80 p-8 shadow-warm backdrop-blur-sm transition-all hover:shadow-warm-lg hover:-translate-y-1 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="mb-6 inline-flex rounded-xl bg-cafe-latte/30 p-4 transition-colors group-hover:bg-cafe-latte/50">
                <feature.icon className="h-8 w-8 text-cafe-espresso" />
              </div>
              <h3 className="mb-3 font-serif text-xl font-semibold text-cafe-espresso">
                {feature.title}
              </h3>
              <p className="text-cafe-mocha leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
