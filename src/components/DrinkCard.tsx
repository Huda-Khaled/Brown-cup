import { cn } from "@/lib/utils";

interface DrinkCardProps {
  name: string;
  description: string;
  price: string;
  image: string;
  index: number;
}

const DrinkCard = ({ name, description, price, image, index }: DrinkCardProps) => {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl bg-card shadow-warm transition-all duration-500",
        "hover:shadow-card-hover hover:-translate-y-2"
      )}
      style={{
        animationDelay: `${index * 100}ms`,
      }}
    >
      {/* Image container */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-cafe-espresso/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        
        {/* Price badge */}
        <div className="absolute right-4 top-4 rounded-full bg-cafe-cream/95 px-4 py-2 shadow-warm backdrop-blur-sm">
          <span className="font-serif text-lg font-semibold text-primary">{price}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="mb-2 font-serif text-2xl font-semibold text-foreground transition-colors group-hover:text-accent">
          {name}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
        
        {/* Order button that appears on hover */}
        <button className="mt-4 w-full rounded-lg bg-primary py-3 font-medium text-primary-foreground opacity-0 transition-all duration-300 group-hover:opacity-100 hover:bg-accent">
          Order Now
        </button>
      </div>
    </div>
  );
};

export default DrinkCard;
