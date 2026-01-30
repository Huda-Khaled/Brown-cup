import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Regular Customer",
    content: "Brown Cup has become my second home. The atmosphere is perfect for working, and their cappuccino is the best in town!",
    rating: 5,
  },
  {
    name: "James Rodriguez",
    role: "Coffee Enthusiast",
    content: "Finally, a café that understands quality coffee. The attention to detail in every cup is remarkable. Highly recommended!",
    rating: 5,
  },
  {
    name: "Emily Chen",
    role: "Remote Worker",
    content: "The free WiFi and quiet ambiance make this the perfect spot for remote work. Plus, the latte art always brightens my day.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="relative bg-cafe-espresso py-20 md:py-32">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="h-full w-full bg-[repeating-linear-gradient(45deg,transparent,transparent_20px,hsl(var(--cafe-cream))_20px,hsl(var(--cafe-cream))_21px)]" />
      </div>
      
      <div className="container relative z-10 mx-auto px-4">
        {/* Section header */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block text-sm font-medium uppercase tracking-widest text-cafe-latte">
            Testimonials
          </span>
          <h2 className="mb-4 font-serif text-4xl font-bold text-cafe-cream md:text-5xl">
            What Our Guests Say
          </h2>
          <p className="mx-auto max-w-xl text-cafe-cream/70">
            Join our community of coffee lovers who've made Brown Cup their favorite spot
          </p>
        </div>
        
        {/* Testimonials grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.name}
              className="group relative rounded-2xl bg-cafe-mocha/20 p-8 backdrop-blur-sm transition-all hover:bg-cafe-mocha/30 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Quote icon */}
              <Quote className="absolute right-6 top-6 h-10 w-10 text-cafe-latte/20" />
              
              {/* Rating */}
              <div className="mb-4 flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-cafe-latte text-cafe-latte" />
                ))}
              </div>
              
              {/* Content */}
              <p className="mb-6 text-cafe-cream/90 leading-relaxed italic">
                "{testimonial.content}"
              </p>
              
              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-cafe-latte/30 flex items-center justify-center">
                  <span className="font-serif text-lg font-bold text-cafe-cream">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-cafe-cream">{testimonial.name}</p>
                  <p className="text-sm text-cafe-cream/60">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
