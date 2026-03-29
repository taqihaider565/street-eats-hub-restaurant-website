import { useState } from "react";
import { MessageCircle, Instagram, MapPin, Mail, Phone } from "lucide-react";
import Layout from "@/components/Layout";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Message sent! 🎉", description: "We'll get back to you soon." });
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <Layout>
      <section className="py-20 bg-background min-h-screen">
        <div className="container max-w-4xl">
          <h1 className="font-display text-4xl md:text-5xl text-center text-accent mb-4">
            HIT US UP
          </h1>
          <p className="text-center text-muted-foreground font-body mb-12">
            Questions, catering, or just wanna say what's up? 💬
          </p>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Contact info */}
            <div className="space-y-6">
              <div className="street-card p-6">
                <h3 className="font-display text-base text-primary mb-4">GET IN TOUCH</h3>
                <div className="space-y-4 text-sm font-body">
                  <a href="mailto:hello@streetbites.com" className="flex items-center gap-3 text-foreground hover:text-primary transition-colors">
                    <Mail size={18} className="text-secondary" /> hello@streetbites.com
                  </a>
                  <a href="tel:+1234567890" className="flex items-center gap-3 text-foreground hover:text-primary transition-colors">
                    <Phone size={18} className="text-accent" /> (123) 456-7890
                  </a>
                  <p className="flex items-center gap-3 text-muted-foreground">
                    <MapPin size={18} className="text-primary" /> Roaming the city daily!
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <a
                  href="https://wa.me/1234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 bg-accent text-accent-foreground font-display text-sm py-4 rounded-lg hover:scale-105 transition-transform"
                >
                  <MessageCircle size={18} /> WHATSAPP
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 bg-secondary text-secondary-foreground font-display text-sm py-4 rounded-lg hover:scale-105 transition-transform"
                >
                  <Instagram size={18} /> INSTAGRAM
                </a>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="street-card p-6 space-y-5">
              <h3 className="font-display text-base text-primary mb-2">DROP A LINE</h3>
              <div>
                <label className="text-sm font-body text-muted-foreground block mb-1">Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-foreground font-body text-sm focus:outline-none focus:border-primary transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="text-sm font-body text-muted-foreground block mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-foreground font-body text-sm focus:outline-none focus:border-primary transition-colors"
                  placeholder="you@email.com"
                />
              </div>
              <div>
                <label className="text-sm font-body text-muted-foreground block mb-1">Message</label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-foreground font-body text-sm focus:outline-none focus:border-primary transition-colors resize-none"
                  placeholder="What's on your mind?"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-primary-foreground font-display text-sm py-4 rounded-lg graffiti-border hover:scale-[1.02] transition-transform"
              >
                SEND IT 🚀
              </button>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
