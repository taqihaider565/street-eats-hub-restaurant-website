import { Link } from "react-router-dom";
import { MapPin, Calendar, Instagram, Flame, Leaf, Star } from "lucide-react";
import Layout from "@/components/Layout";
import heroImg from "@/assets/hero-truck.jpg";
import tacosImg from "@/assets/tacos.jpg";
import burgersImg from "@/assets/burgers.jpg";
import drinksImg from "@/assets/drinks.jpg";

const highlights = [
  { name: "Fuego Taco", desc: "Spicy carnitas with mango salsa", price: "$4.50", img: tacosImg, badge: "🔥 Spicy" },
  { name: "Smash Burger", desc: "Double patty, secret sauce, pickles", price: "$8.99", img: burgersImg, badge: "⭐ Best Seller" },
  { name: "Tropical Cooler", desc: "Mango, pineapple & mint crush", price: "$3.50", img: drinksImg, badge: "🌿 Vegan" },
];

const Index = () => (
  <Layout>
    {/* Hero */}
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
      <img
        src={heroImg}
        alt="Street Bites food truck serving customers on a vibrant urban street"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      <div className="relative z-10 text-center px-4 max-w-3xl">
        <h1 className="font-display text-5xl md:text-7xl text-primary neon-glow leading-tight mb-4">
          EAT THE<br />STREET
        </h1>
        <p className="font-body text-lg md:text-xl text-foreground/90 mb-8 max-w-lg mx-auto">
          Bold flavors. Wild vibes. The freshest street food rolling through your city.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/menu"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-display text-sm rounded-lg graffiti-border hover:scale-105 transition-transform"
          >
            <Flame size={18} /> VIEW MENU
          </Link>
          <a
            href="#location"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground font-display text-sm rounded-lg hover:scale-105 transition-transform"
          >
            <MapPin size={18} /> FIND THE TRUCK
          </a>
        </div>
      </div>
    </section>

    {/* Menu highlights */}
    <section className="py-20 bg-background">
      <div className="container">
        <h2 className="font-display text-3xl md:text-4xl text-center text-secondary pink-glow mb-12">
          FAN FAVORITES
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item) => (
            <div key={item.name} className="street-card group">
              <div className="aspect-square overflow-hidden">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  width={800}
                  height={800}
                />
              </div>
              <div className="p-5">
                <span className="tag-badge bg-muted text-foreground mb-2">{item.badge}</span>
                <h3 className="font-display text-lg text-primary mt-2">{item.name}</h3>
                <p className="text-muted-foreground text-sm font-body mt-1">{item.desc}</p>
                <p className="font-display text-xl text-accent mt-3">{item.price}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary font-display text-sm rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            FULL MENU →
          </Link>
        </div>
      </div>
    </section>

    {/* Location */}
    <section id="location" className="py-20 bg-card">
      <div className="container text-center">
        <h2 className="font-display text-3xl md:text-4xl text-accent mb-6">📍 FIND US TODAY</h2>
        <p className="text-muted-foreground font-body text-lg mb-4 max-w-md mx-auto">
          We roll through different spots every day. Check our socials for real-time updates!
        </p>
        <div className="inline-flex items-center gap-3 bg-muted px-6 py-4 rounded-lg graffiti-border">
          <MapPin className="text-primary" size={24} />
          <div className="text-left">
            <p className="font-display text-sm text-foreground">TODAY'S SPOT</p>
            <p className="text-muted-foreground font-body text-sm">Downtown Arts District, 5th & Main — 11am-9pm</p>
          </div>
        </div>
      </div>
    </section>

    {/* Events preview */}
    <section className="py-20 bg-background">
      <div className="container text-center">
        <h2 className="font-display text-3xl md:text-4xl text-secondary pink-glow mb-8">UPCOMING EVENTS</h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {[
            { date: "APR 5", name: "Downtown Food Fest", loc: "Central Park" },
            { date: "APR 12", name: "Night Market Pop-Up", loc: "Warehouse District" },
          ].map((e) => (
            <div key={e.name} className="street-card p-6 text-left flex gap-4 items-center">
              <div className="bg-primary text-primary-foreground font-display text-sm px-3 py-2 rounded-lg text-center min-w-[60px]">
                {e.date}
              </div>
              <div>
                <h3 className="font-display text-base text-foreground">{e.name}</h3>
                <p className="text-muted-foreground text-sm font-body flex items-center gap-1">
                  <MapPin size={14} /> {e.loc}
                </p>
              </div>
            </div>
          ))}
        </div>
        <Link
          to="/events"
          className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-secondary text-secondary-foreground font-display text-sm rounded-lg hover:scale-105 transition-transform"
        >
          <Calendar size={16} /> ALL EVENTS
        </Link>
      </div>
    </section>

    {/* Instagram */}
    <section className="py-20 bg-card">
      <div className="container text-center">
        <h2 className="font-display text-3xl md:text-4xl text-primary neon-glow mb-4">📸 THE GRAM</h2>
        <p className="text-muted-foreground font-body mb-8">Follow us @streetbites for daily specials & truck locations</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto">
          {[tacosImg, burgersImg, drinksImg, heroImg].map((img, i) => (
            <a
              key={i}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="aspect-square overflow-hidden rounded-lg group"
            >
              <img
                src={img}
                alt="Instagram post"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
                width={400}
                height={400}
              />
            </a>
          ))}
        </div>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-8 text-secondary font-display text-sm hover:underline"
        >
          <Instagram size={18} /> FOLLOW @STREETBITES
        </a>
      </div>
    </section>
  </Layout>
);

export default Index;
