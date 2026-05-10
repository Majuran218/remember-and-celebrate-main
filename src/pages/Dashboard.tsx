import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Plus, Cake, Heart, Cloud, Calendar, CreditCard } from "lucide-react";
import { motion } from "framer-motion";
import { getCurrencyByCountry } from "@/lib/countries";
import Navbar from "@/components/Navbar";
import type { Database } from "@/integrations/supabase/types";

type Event = Database["public"]["Tables"]["events"]["Row"];

const eventIcons: Record<string, React.ReactNode> = {
  birthday: <Cake className="h-5 w-5" />,
  wedding_anniversary: <Heart className="h-5 w-5" />,
  funeral: <Cloud className="h-5 w-5" />,
  funeral_anniversary: <Calendar className="h-5 w-5" />,
};

const eventLabels: Record<string, string> = {
  birthday: "Birthday",
  wedding_anniversary: "Wedding Anniversary",
  funeral: "Funeral",
  funeral_anniversary: "Funeral Anniversary",
};

const eventColors: Record<string, string> = {
  birthday: "bg-primary/10 text-primary",
  wedding_anniversary: "bg-accent/10 text-accent",
  funeral: "bg-muted text-muted-foreground",
  funeral_anniversary: "bg-secondary text-secondary-foreground",
};

const Dashboard = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      if (!user) return;
      const { data } = await supabase
        .from("events")
        .select("*")
        .order("created_at", { ascending: false });
      setEvents(data || []);
      setLoading(false);
    };
    fetchEvents();
  }, [user]);

  const stats = {
    total: events.length,
    paid: events.filter((e) => e.is_paid).length,
    unpaid: events.filter((e) => !e.is_paid).length,
  };

  return (
    <div className="min-h-screen bg-gradient-warm">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex items-center justify-between"
        >
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground">My Events</h1>
            <p className="text-muted-foreground">Manage your life celebrations</p>
          </div>
          <Link to="/create-event">
            <Button variant="gold">
              <Plus className="mr-2 h-4 w-4" /> Create Event
            </Button>
          </Link>
        </motion.div>

        {/* Stats */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { label: "Total Events", value: stats.total, icon: <Calendar className="h-5 w-5 text-primary" /> },
            { label: "Paid", value: stats.paid, icon: <CreditCard className="h-5 w-5 text-sage" /> },
            { label: "Unpaid", value: stats.unpaid, icon: <CreditCard className="h-5 w-5 text-accent" /> },
          ].map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Card>
                <CardContent className="flex items-center gap-4 p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">{stat.icon}</div>
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="font-display text-2xl font-bold">{stat.value}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Events List */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          </div>
        ) : events.length === 0 ? (
          <Card className="py-16 text-center">
            <CardContent>
              <Heart className="mx-auto mb-4 h-12 w-12 text-muted-foreground/40" />
              <h3 className="font-display text-xl font-semibold">No events yet</h3>
              <p className="mb-6 text-muted-foreground">Create your first life event to get started</p>
              <Link to="/create-event">
                <Button variant="gold">
                  <Plus className="mr-2 h-4 w-4" /> Create Event
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event, i) => {
              const { symbol } = getCurrencyByCountry(event.country);
              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link to={`/event/${event.id}`}>
                    <Card className="h-full transition-all hover:shadow-gold hover:-translate-y-1 cursor-pointer">
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${eventColors[event.event_type]}`}>
                            {eventIcons[event.event_type]}
                          </div>
                          <Badge variant={event.is_paid ? "default" : "destructive"}>
                            {event.is_paid ? "Paid" : "Unpaid"}
                          </Badge>
                        </div>
                        <CardTitle className="font-display text-lg">{event.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2 text-sm">
                        <p className="text-muted-foreground">
                          <span className="font-medium text-foreground">For:</span> {event.person_name}
                        </p>
                        <p className="text-muted-foreground">
                          <span className="font-medium text-foreground">Type:</span> {eventLabels[event.event_type]}
                        </p>
                        <p className="text-muted-foreground">
                          <span className="font-medium text-foreground">Date:</span>{" "}
                          {new Date(event.event_date).toLocaleDateString()}
                        </p>
                        <p className="font-display text-lg font-bold text-primary">
                          {symbol}{event.amount}
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
