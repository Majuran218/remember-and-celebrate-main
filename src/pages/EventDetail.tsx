import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { getCurrencyByCountry } from "@/lib/countries";
import { motion } from "framer-motion";
import { ArrowLeft, CreditCard, Cake, Heart, Cloud, Calendar, User, Mail, MessageSquare } from "lucide-react";
import Navbar from "@/components/Navbar";
import type { Database } from "@/integrations/supabase/types";

type Event = Database["public"]["Tables"]["events"]["Row"];

const eventIcons: Record<string, React.ReactNode> = {
  birthday: <Cake className="h-8 w-8" />,
  wedding_anniversary: <Heart className="h-8 w-8" />,
  funeral: <Cloud className="h-8 w-8" />,
  funeral_anniversary: <Calendar className="h-8 w-8" />,
};

const eventLabels: Record<string, string> = {
  birthday: "Birthday Wishes",
  wedding_anniversary: "Wedding Anniversary",
  funeral: "Funeral",
  funeral_anniversary: "Funeral Anniversary",
};

const EventDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    const fetchEvent = async () => {
      if (!id) return;
      const { data } = await supabase.from("events").select("*").eq("id", id).single();
      setEvent(data);
      setLoading(false);
    };
    fetchEvent();
  }, [id]);

  const handlePayment = async () => {
    if (!event || !user) return;
    setPaying(true);

    // Create payment record
    const { error: payError } = await supabase.from("payments").insert({
      user_id: user.id,
      event_id: event.id,
      amount: event.amount,
      currency: event.currency,
      country: event.country,
      status: "completed",
      payment_method: "card",
      transaction_id: `TXN-${Date.now()}`,
    });

    if (payError) {
      toast({ title: "Payment failed", description: payError.message, variant: "destructive" });
      setPaying(false);
      return;
    }

    // Mark event as paid
    const { error: updateError } = await supabase
      .from("events")
      .update({ is_paid: true })
      .eq("id", event.id);

    if (updateError) {
      toast({ title: "Error", description: updateError.message, variant: "destructive" });
    } else {
      toast({ title: "Payment successful!", description: "Your event has been activated." });
      setEvent({ ...event, is_paid: true });
    }
    setPaying(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-warm">
        <Navbar />
        <div className="flex justify-center py-20">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen bg-gradient-warm">
        <Navbar />
        <div className="container mx-auto px-4 py-20 text-center">
          <h2 className="font-display text-2xl">Event not found</h2>
          <Button variant="gold" className="mt-4" onClick={() => navigate("/dashboard")}>
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  const { symbol } = getCurrencyByCountry(event.country);

  return (
    <div className="min-h-screen bg-gradient-warm">
      <Navbar />
      <div className="container mx-auto max-w-2xl px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Button variant="ghost" className="mb-6" onClick={() => navigate("/dashboard")}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
          </Button>

          <Card className="overflow-hidden">
            <div className="bg-gradient-gold p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent-foreground/20 text-accent-foreground">
                  {eventIcons[event.event_type]}
                </div>
                <div>
                  <h1 className="font-display text-2xl font-bold text-accent-foreground">{event.title}</h1>
                  <p className="text-accent-foreground/80">{eventLabels[event.event_type]}</p>
                </div>
                <Badge className="ml-auto" variant={event.is_paid ? "default" : "destructive"}>
                  {event.is_paid ? "Paid" : "Unpaid"}
                </Badge>
              </div>
            </div>

            <CardContent className="space-y-6 p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex items-center gap-3">
                  <User className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Person</p>
                    <p className="font-medium">{event.person_name}</p>
                  </div>
                </div>
                {event.person_email && (
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Email</p>
                      <p className="font-medium">{event.person_email}</p>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Event Date</p>
                    <p className="font-medium">{new Date(event.event_date).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <CreditCard className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Amount</p>
                    <p className="font-display text-lg font-bold text-primary">
                      {symbol}{event.amount} {event.currency}
                    </p>
                  </div>
                </div>
              </div>

              {event.message && (
                <div className="rounded-lg border bg-muted/50 p-4">
                  <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <MessageSquare className="h-4 w-4" /> Personal Message
                  </div>
                  <p className="text-foreground">{event.message}</p>
                </div>
              )}

              {event.description && (
                <div>
                  <p className="mb-1 text-sm text-muted-foreground">Description</p>
                  <p>{event.description}</p>
                </div>
              )}

              {!event.is_paid && (
                <Button variant="gold" size="lg" className="w-full" onClick={handlePayment} disabled={paying}>
                  {paying ? "Processing..." : `Pay Now — ${symbol}${event.amount} ${event.currency}`}
                </Button>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default EventDetail;
