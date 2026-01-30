import DrinkCard from "./DrinkCard";

// Import all drink images
import espressoImg from "@/assets/espresso.jpg";
import cappuccinoImg from "@/assets/cappuccino.jpg";
import latteImg from "@/assets/latte.jpg";
import icedCoffeeImg from "@/assets/iced-coffee.jpg";
import frappuccinoImg from "@/assets/frappuccino.jpg";
import lemonadeImg from "@/assets/lemonade.jpg";

const drinks = [
  {
    name: "Espresso",
    description: "A bold, concentrated shot of pure coffee essence with rich crema.",
    price: "350",
    image: espressoImg,
  },
  {
    name: "Cappuccino",
    description: "Velvety steamed milk meets espresso, crowned with artful foam.",
    price: "450",
    image: cappuccinoImg,
  },
  {
    name: "Caffè Latte",
    description: "Smooth espresso embraced by silky steamed milk.",
    price: "500",
    image: latteImg,
  },
  {
    name: "Iced Coffee",
    description: "Refreshingly chilled, cold-brewed excellence served over ice.",
    price: "400",
    image: icedCoffeeImg,
  },
  {
    name: "Frappuccino",
    description: "Blended frozen delight topped with whipped cream and chocolate.",
    price: "550",
    image: frappuccinoImg,
  },
  {
    name: "Fresh Lemonade",
    description: "Hand-squeezed lemons with fresh mint, perfectly sweetened.",
    price: "300",
    image: lemonadeImg,
  },
];

const Menu = () => {
  return (
    <section id="menu" className="relative bg-background py-20 md:py-32">
      {/* Background decoration */}
      <div className="absolute left-1/2 top-0 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-cafe-mocha/20 to-transparent" />
      
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block text-sm font-medium uppercase tracking-widest text-cafe-mocha">
            Our Selection
          </span>
          <h2 className="mb-4 font-serif text-4xl font-bold text-cafe-espresso md:text-5xl">
            Signature Drinks
          </h2>
          <p className="mx-auto max-w-xl text-cafe-mocha">
            Each drink is crafted with care using premium ingredients and time-honored techniques
          </p>
        </div>
        
        {/* Drinks grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {drinks.map((drink, index) => (
            <DrinkCard
              key={drink.name}
              name={drink.name}
              description={drink.description}
              price={drink.price}
              image={drink.image}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
