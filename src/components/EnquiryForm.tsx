import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { whatsappLink } from "@/data/site";
import { CheckCircle2 } from "lucide-react";

interface Props {
  defaultProduct?: string;
  compact?: boolean;
}

export function EnquiryForm({ defaultProduct, compact }: Props) {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    product: defaultProduct ?? "",
    qty: "",
    message: "",
  });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const msg = `New Enquiry%0A---%0AName: ${form.name}%0APhone: ${form.phone}%0AEmail: ${form.email}%0AProduct: ${form.product}%0AQuantity: ${form.qty}%0AMessage: ${form.message}`;
    window.open(whatsappLink(decodeURIComponent(msg)), "_blank");
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-accent" />
        <h3 className="mt-4 font-display text-2xl font-bold text-primary">Enquiry sent!</h3>
        <p className="mt-2 text-muted-foreground">
          We've opened WhatsApp with your details. Our team will get back to you shortly.
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => {
            setSent(false);
            setForm({ name: "", phone: "", email: "", product: "", qty: "", message: "" });
          }}
        >
          Send another enquiry
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className={
        compact
          ? "space-y-4"
          : "rounded-2xl border border-border bg-card p-6 shadow-sm space-y-4 sm:p-8"
      }
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Full Name *</Label>
          <Input
            id="name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
          />
        </div>
        <div>
          <Label htmlFor="phone">Phone *</Label>
          <Input
            id="phone"
            required
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="10-digit mobile"
          />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
          />
        </div>
        <div>
          <Label htmlFor="qty">Quantity Required</Label>
          <Input
            id="qty"
            value={form.qty}
            onChange={(e) => setForm({ ...form, qty: e.target.value })}
            placeholder="e.g. 20 tons"
          />
        </div>
      </div>
      <div>
        <Label htmlFor="product">Product / Service</Label>
        <Input
          id="product"
          value={form.product}
          onChange={(e) => setForm({ ...form, product: e.target.value })}
          placeholder="e.g. Gray M Sand"
        />
      </div>
      <div>
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Delivery location, timeline, additional requirements..."
        />
      </div>
      <Button
        type="submit"
        size="lg"
        className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
      >
        Send Enquiry
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        Your enquiry is delivered instantly via WhatsApp.
      </p>
    </form>
  );
}
