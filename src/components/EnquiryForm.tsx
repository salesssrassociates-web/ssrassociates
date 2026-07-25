import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";

import { site } from "@/data/site";
import emailjs from "@emailjs/browser";

interface Props {  
  defaultProduct?: string;
  compact?: boolean;
  successRedirect?: string;
  onSuccess?: () => void; // Add this prop
}

export function EnquiryForm({ defaultProduct, compact, successRedirect, onSuccess }: Props) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    product: defaultProduct ?? "",
    qty: "",
    location: "",
    timeline: "",
    message: "",
  });

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const templateParams = {
        to_email: "sales.ssrassociates@gmail.com",
        from_name: form.name,
        from_email: form.email || "No email provided",
        phone: form.phone,
        product: form.product || "Not specified",
        quantity: form.qty || "Not specified",
        location: form.location || "Not specified",
        timeline: form.timeline || "Not specified",
        message: form.message || "No message provided",
        time: new Date().toLocaleString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }),
      };

      const response = await emailjs.send(
        site.emailjs.serviceId,
        site.emailjs.templateId,
        templateParams,
        site.emailjs.publicKey
      );

      if (response.status === 200) {
        setIsSubmitting(false);
        // Call onSuccess callback if provided
        if (onSuccess) {
          onSuccess();
        } else if (successRedirect) {
          window.location.href = successRedirect;
        }
      } else {
        throw new Error("Failed to send email");
      }
    } catch (error) {
      console.error("Email sending failed:", error);
      setError("Failed to send enquiry. Please try again or contact us directly.");
      setIsSubmitting(false);
    }
  };

  const fallbackToWhatsApp = (message: string) => {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
    
    setTimeout(() => {
      setIsSubmitting(false);
      if (onSuccess) {
        onSuccess();
      } else if (successRedirect) {
        window.location.href = successRedirect;
      }
    }, 500);
  };

  return (
    <form
      onSubmit={onSubmit}
      className={
        compact
          ? "space-y-4"
          : "rounded-2xl border border-border bg-card p-6 shadow-sm space-y-4 sm:p-8"
      }
    >
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
          <p className="font-medium">❌ {error}</p>
          <button
            type="button"
            className="mt-1 text-sm underline hover:no-underline"
            onClick={() => {
              const message = `New Enquiry - SSR ASSOCIATES
---
Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email || "Not provided"}
Product: ${form.product || "Not specified"}
Quantity: ${form.qty || "Not specified"}
Location: ${form.location || "Not specified"}
Timeline: ${form.timeline || "Not specified"}
Message: ${form.message || "No message"}`;
              fallbackToWhatsApp(message);
            }}
          >
            📱 Try WhatsApp instead
          </button>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Full Name *</Label>
          <Input
            id="name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your full name"
          />
        </div>
        <div>
          <Label htmlFor="phone">Phone Number *</Label>
          <Input
            id="phone"
            required
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="10-digit mobile number"
          />
        </div>
      </div>
      
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="email">Email Address</Label>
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
            placeholder="e.g. 20 tons, 100 bags"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="product">Product / Service</Label>
          <Input
            id="product"
            value={form.product}
            onChange={(e) => setForm({ ...form, product: e.target.value })}
            placeholder="e.g. Gray M Sand, Blue Metal"
          />
        </div>
        <div>
          <Label htmlFor="location">Delivery Location</Label>
          <Input
            id="location"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            placeholder="e.g. Chennai, Tambaram"
          />
        </div>
      </div>
      
      <div>
        <Label htmlFor="timeline">Preferred Timeline</Label>
        <Input
          id="timeline"
          value={form.timeline}
          onChange={(e) => setForm({ ...form, timeline: e.target.value })}
          placeholder="e.g. Immediate, Within 2 weeks"
        />
      </div>

      <div>
        <Label htmlFor="message">Additional Requirements</Label>
        <Textarea
          id="message"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Specific requirements, delivery instructions, additional information..."
        />
      </div>
      
      <Button
        type="submit"
        size="lg"
        className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Sending Enquiry...
          </>
        ) : (
          "Send Enquiry"
        )}
      </Button>
      
      <p className="text-center text-xs text-muted-foreground">
        Your enquiry will be sent directly to SSR ASSOCIATES via email.
      </p>
    </form>
  );
}