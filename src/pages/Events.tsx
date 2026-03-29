import { MapPin, Clock, CalendarDays } from "lucide-react";
import Layout from "@/components/Layout";

const events = [
  { date: "APR 5", day: "Saturday", name: "Downtown Food Fest", location: "Central Park, Main Stage Area", time: "11:00 AM – 9:00 PM", desc: "The biggest food festival of the spring! Live music, 20+ food trucks, and street art battles." },
  { date: "APR 12", day: "Saturday", name: "Night Market Pop-Up", location: "Warehouse District, 8th Ave", time: "6:00 PM – 12:00 AM", desc: "After-dark eats with DJ sets, neon lights, and our special midnight menu." },
  { date: "APR 19", day: "Saturday", name: "University Block Party", location: "State University, South Quad", time: "12:00 PM – 6:00 PM", desc: "Fueling the campus with street food and vibes. Student specials all day!" },
  { date: "APR 26", day: "Saturday", name: "Taco Throwdown", location: "Riverside Park Pavilion", time: "2:00 PM – 8:00 PM", desc: "Head-to-head taco competition. Vote for your favorite and win free tacos for a month!" },
  { date: "MAY 3", day: "Saturday", name: "Arts District Crawl", location: "Arts District, Gallery Row", time: "4:00 PM – 10:00 PM", desc: "Art, food, and culture collide. Gallery openings paired with our special tasting menu." },
  { date: "MAY 10", day: "Saturday", name: "Mother's Day Brunch Pop-Up", location: "Botanical Gardens", time: "10:00 AM – 3:00 PM", desc: "Special brunch menu for mom! Mimosa bar and flower crown station included." },
];

const Events = () => (
  <Layout>
    <section className="py-20 bg-background min-h-screen">
      <div className="container max-w-3xl">
        <h1 className="font-display text-4xl md:text-5xl text-center text-secondary pink-glow mb-4">
          EVENTS
        </h1>
        <p className="text-center text-muted-foreground font-body mb-12">
          Catch us at these upcoming spots. Don't miss the party! 🎉
        </p>

        <div className="space-y-6">
          {events.map((event) => (
            <div key={event.name} className="street-card p-6 flex flex-col sm:flex-row gap-5">
              <div className="bg-primary text-primary-foreground font-display text-center px-4 py-3 rounded-lg min-w-[80px] self-start">
                <div className="text-lg leading-tight">{event.date}</div>
                <div className="text-xs opacity-80">{event.day}</div>
              </div>
              <div className="flex-1">
                <h3 className="font-display text-lg text-foreground mb-2">{event.name}</h3>
                <p className="text-muted-foreground text-sm font-body mb-3">{event.desc}</p>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1"><MapPin size={14} className="text-accent" /> {event.location}</span>
                  <span className="flex items-center gap-1"><Clock size={14} className="text-secondary" /> {event.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Events;
