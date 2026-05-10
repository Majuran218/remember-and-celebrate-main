import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { countries, getCurrencyByCountry, eventPricing } from "@/lib/countries";
import { motion } from "framer-motion";
import { Cake, Heart, Cloud, Calendar } from "lucide-react";
import Navbar from "@/components/Navbar";
import type { Database } from "@/integrations/supabase/types";

type EventType = Database["public"]["Enums"]["event_type"];

const eventOptions: { value: EventType; label: string; icon: React.ReactNode; description: string }[] = [
  { value: "birthday", label: "Birthday Wishes", icon: <Cake className="h-6 w-6" />, description: "Celebrate someone's special day" },
  { value: "wedding_anniversary", label: "Wedding Anniversary", icon: <Heart className="h-6 w-6" />, description: "Honor love and commitment" },
  { value: "funeral", label: "Funeral", icon: <Cloud className="h-6 w-6" />, description: "Pay respects and honor memory" },
  { value: "funeral_anniversary", label: "Funeral Anniversary", icon: <Calendar className="h-6 w-6" />, description: "Remember and commemorate" },
];

const CreateEvent = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    eventType: "" as EventType | "",
    title: "",
    personName: "",
    personEmail: "",
    eventDate: "",
    message: "",
    description: "",
    country: "US",
  });

  const currency = getCurrencyByCountry(form.country);
  const price = form.eventType ? eventPricing[form.eventType] : 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !form.eventType) return;
    setLoading(true);

    const { error } = await supabase.from("events").insert({
      user_id: user.id,
      event_type: form.eventType,
      title: form.title,
      person_name: form.personName,
      person_email: form.personEmail || null,
      event_date: form.eventDate,
      message: form.message || null,
      description: form.description || null,
      country: form.country,
      currency: currency.currency,
      amount: price,
    });

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Event created!", description: "Proceed to payment." });
      navigate("/dashboard");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-warm">
      <Navbar />
      <div className="container mx-auto max-w-2xl px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="mb-2 font-display text-3xl font-bold">Create New Event</h1>
          <p className="mb-8 text-muted-foreground">Fill in the details to celebrate a life moment</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Event Type Selection */}
            <div className="space-y-3">
              <Label className="text-base font-semibold">Choose Event Type</Label>
              <div className="grid grid-cols-2 gap-3">
                {eventOptions.map((opt) => (
                  <Card
                    key={opt.value}
                    className={`cursor-pointer transition-all hover:shadow-gold ${
                      form.eventType === opt.value
                        ? "border-primary ring-2 ring-primary/20 shadow-gold"
                        : "hover:-translate-y-0.5"
                    }`}
                    onClick={() => setForm({ ...form, eventType: opt.value })}
                  >
                    <CardContent className="flex flex-col items-center gap-2 p-4 text-center">
                      <div className={`text-primary ${form.eventType === opt.value ? "scale-110" : ""} transition-transform`}>
                        {opt.icon}
                      </div>
                      <p className="font-display text-sm font-semibold">{opt.label}</p>
                      <p className="text-xs text-muted-foreground">{opt.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {form.eventType && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="font-display text-lg">Event Details</CardTitle>
                    <CardDescription>Tell us about this special occasion</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Event Title</Label>
                      <Input id="title" placeholder="e.g., John's 30th Birthday" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="personName">Person's Name</Label>
                        <Input id="personName" placeholder="Full name" value={form.personName} onChange={(e) => setForm({ ...form, personName: e.target.value })} required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="personEmail">Person's Email (optional)</Label>
                        <Input id="personEmail" type="email" placeholder="email@example.com" value={form.personEmail} onChange={(e) => setForm({ ...form, personEmail: e.target.value })} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="eventDate">Event Date</Label>
                      <Input id="eventDate" type="date" value={form.eventDate} onChange={(e) => setForm({ ...form, eventDate: e.target.value })} required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Personal Message</Label>
                      <Textarea id="message" placeholder="Write your heartfelt message..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={4} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="description">Additional Description (optional)</Label>
                      <Textarea id="description" placeholder="Any additional details..." value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} />
                    </div>
                  </CardContent>
                </Card>

                {/* Country & Payment */}
                <Card>
                  <CardHeader>
                    <CardTitle className="font-display text-lg">Country & Payment</CardTitle>
                    <CardDescription>Select your country for currency</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>Country</Label>
                      <Select value={form.country} onValueChange={(v) => setForm({ ...form, country: v })}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select country" />
                        </SelectTrigger>
                        <SelectContent>
                          {countries.map((c) => (
                            <SelectItem key={c.code} value={c.code}>
                              {c.name} ({c.currencySymbol} {c.currency})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Event Fee</span>
                        <span className="font-display text-2xl font-bold text-primary">
                          {currency.symbol}{price.toFixed(2)} {currency.currency}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Button type="submit" variant="gold" size="lg" className="w-full" disabled={loading}>
                  {loading ? "Creating..." : `Create Event — ${currency.symbol}${price.toFixed(2)}`}
                </Button>
              </motion.div>
            )}
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default CreateEvent;
