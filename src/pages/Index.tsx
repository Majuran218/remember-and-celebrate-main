import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Heart, Cake, Cloud, Calendar, ArrowRight, Shield, Globe, CreditCard } from "lucide-react";
import Navbar from "@/components/Navbar";

const events = [
  { icon: <Cake className="h-8 w-8" />, title: "Birthday Wishes", desc: "Send heartfelt birthday greetings to your loved ones with personalized messages." },
  { icon: <Heart className="h-8 w-8" />, title: "Wedding Anniversary", desc: "Celebrate the beautiful bond of marriage with thoughtful anniversary wishes." },
  { icon: <Cloud className="h-8 w-8" />, title: "Funeral", desc: "Pay respects and honor the memory of those who have passed with dignity." },
  { icon: <Calendar className="h-8 w-8" />, title: "Funeral Anniversary", desc: "Commemorate and remember loved ones on the anniversary of their passing." },
];

const features = [
  { icon: <Globe className="h-6 w-6" />, title: "Worldwide Coverage", desc: "Support for 30+ countries with local currencies" },
  { icon: <CreditCard className="h-6 w-6" />, title: "Secure Payments", desc: "Country-wise pricing in your local currency" },
  { icon: <Shield className="h-6 w-6" />, title: "Private & Secure", desc: "Your personal moments are kept safe and secure" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-warm">
      <Navbar />

      {/* Hero */}
      <section className="container mx-auto px-4 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Heart className="h-8 w-8 text-primary" fill="currentColor" />
          </div>
          <h1 className="font-display text-5xl font-bold leading-tight text-foreground md:text-6xl">
            Celebrate Life's
            <span className="text-gradient-gold"> Precious Moments</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            From birthdays to anniversaries, from honoring memories to celebrating love — 
            Life Event Hub brings your heartfelt wishes to life across the globe.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link to="/auth">
              <Button variant="gold" size="lg" className="px-8">
                Get Started <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <a href="#events">
              <Button variant="gold-outline" size="lg" className="px-8">
                Explore Events
              </Button>
            </a>
          </div>
        </motion.div>
      </section>

      {/* Event Types */}
      <section id="events" className="container mx-auto px-4 py-16">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <h2 className="mb-2 text-center font-display text-3xl font-bold">Life Events We Celebrate</h2>
          <p className="mb-12 text-center text-muted-foreground">Choose from our meaningful event categories</p>
        </motion.div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {events.map((event, i) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="h-full text-center transition-all hover:shadow-gold hover:-translate-y-1">
                <CardContent className="flex flex-col items-center gap-3 p-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    {event.icon}
                  </div>
                  <h3 className="font-display text-lg font-semibold">{event.title}</h3>
                  <p className="text-sm text-muted-foreground">{event.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid gap-8 sm:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-4"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                {f.icon}
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-16">
        <Card className="bg-gradient-gold p-1">
          <CardContent className="flex flex-col items-center gap-4 rounded-[calc(var(--radius)-4px)] bg-background p-12 text-center">
            <h2 className="font-display text-3xl font-bold">Ready to Celebrate?</h2>
            <p className="max-w-lg text-muted-foreground">
              Join thousands of users who trust Life Event Hub to honor life's most important moments.
            </p>
            <Link to="/auth">
              <Button variant="gold" size="lg" className="mt-2 px-10">
                Create Your First Event <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} Life Event Hub. Celebrating life's precious moments.</p>
      </footer>
    </div>
  );
};

export default Index;
