import { useState } from "react";
import { Flame, Leaf, Star, Droplets } from "lucide-react";
import Layout from "@/components/Layout";
import tacosImg from "@/assets/tacos.jpg";
import burgersImg from "@/assets/burgers.jpg";
import drinksImg from "@/assets/drinks.jpg";

type Category = "tacos" | "burgers" | "drinks";

const categories: { id: Category; label: string; img: string }[] = [
  { id: "tacos", label: "🌮 Tacos", img: tacosImg },
  { id: "burgers", label: "🍔 Burgers", img: burgersImg },
  { id: "drinks", label: "🥤 Drinks", img: drinksImg },
];

interface MenuItem {
  name: string;
  desc: string;
  price: string;
  tags: { icon: React.ReactNode; label: string }[];
}

const menuData: Record<Category, MenuItem[]> = {
  tacos: [
    { name: "Fuego Taco", desc: "Spicy carnitas, mango salsa, cotija cheese & jalapeños", price: "$4.50", tags: [{ icon: <Flame size={14} />, label: "Spicy" }] },
    { name: "Baja Fish Taco", desc: "Beer-battered cod, chipotle crema, slaw", price: "$5.00", tags: [{ icon: <Star size={14} />, label: "Popular" }] },
    { name: "Garden Verde", desc: "Grilled veggies, guac, pico de gallo, lime squeeze", price: "$4.00", tags: [{ icon: <Leaf size={14} />, label: "Vegan" }] },
    { name: "BBQ Pulled Pork", desc: "Slow-cooked pork, smoky BBQ, pickled onions", price: "$5.50", tags: [{ icon: <Flame size={14} />, label: "Spicy" }, { icon: <Star size={14} />, label: "Best Seller" }] },
    { name: "Shrimp Diablo", desc: "Spicy garlic shrimp, avocado, habanero drizzle", price: "$6.00", tags: [{ icon: <Flame size={14} />, label: "Extra Spicy" }] },
  ],
  burgers: [
    { name: "The Smash", desc: "Double patty, American cheese, secret sauce, pickles", price: "$8.99", tags: [{ icon: <Star size={14} />, label: "Best Seller" }] },
    { name: "Truffle Melt", desc: "Wagyu patty, truffle aioli, caramelized onions, gruyère", price: "$12.00", tags: [{ icon: <Star size={14} />, label: "Premium" }] },
    { name: "Spicy Jalapeño", desc: "Pepper jack, crispy jalapeños, chipotle mayo", price: "$9.50", tags: [{ icon: <Flame size={14} />, label: "Spicy" }] },
    { name: "Plant Crusher", desc: "Beyond patty, vegan cheese, house pickles", price: "$10.00", tags: [{ icon: <Leaf size={14} />, label: "Vegan" }] },
  ],
  drinks: [
    { name: "Tropical Cooler", desc: "Mango, pineapple & fresh mint crush over ice", price: "$3.50", tags: [{ icon: <Leaf size={14} />, label: "Vegan" }] },
    { name: "Berry Blast", desc: "Mixed berries, lime, sparkling water", price: "$4.00", tags: [{ icon: <Droplets size={14} />, label: "Fresh" }] },
    { name: "Horchata", desc: "Classic cinnamon rice milk, chilled", price: "$3.00", tags: [{ icon: <Star size={14} />, label: "Popular" }] },
    { name: "Street Lemonade", desc: "Fresh-squeezed with a kick of ginger", price: "$3.50", tags: [{ icon: <Droplets size={14} />, label: "Fresh" }] },
  ],
};

const MenuPage = () => {
  const [active, setActive] = useState<Category>("tacos");

  return (
    <Layout>
      <section className="py-20 bg-background min-h-screen">
        <div className="container">
          <h1 className="font-display text-4xl md:text-5xl text-center text-primary neon-glow mb-4">
            OUR MENU
          </h1>
          <p className="text-center text-muted-foreground font-body mb-12 max-w-md mx-auto">
            Every bite is a block party. Pick your poison. 🔥
          </p>

          {/* Category tabs */}
          <div className="flex justify-center gap-3 mb-12 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`font-display text-sm px-6 py-3 rounded-lg transition-all duration-200 ${
                  active === cat.id
                    ? "bg-primary text-primary-foreground graffiti-border"
                    : "bg-muted text-foreground hover:bg-muted/80"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Category hero */}
          <div className="mb-12 rounded-xl overflow-hidden max-w-2xl mx-auto graffiti-border">
            <img
              src={categories.find((c) => c.id === active)!.img}
              alt={active}
              className="w-full h-48 md:h-64 object-cover"
              loading="lazy"
            />
          </div>

          {/* Menu items */}
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {menuData[active].map((item) => (
              <div key={item.name} className="street-card p-6 flex justify-between items-start gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap gap-2 mb-2">
                    {item.tags.map((tag, i) => (
                      <span key={i} className="tag-badge bg-muted text-foreground">
                        {tag.icon} {tag.label}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-display text-base text-foreground">{item.name}</h3>
                  <p className="text-muted-foreground text-sm font-body mt-1">{item.desc}</p>
                </div>
                <span className="font-display text-xl text-accent whitespace-nowrap">{item.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default MenuPage;
