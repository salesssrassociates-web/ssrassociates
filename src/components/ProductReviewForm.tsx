import { useEffect, useState, type FormEvent } from "react";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface LocalReview {
  name: string;
  rating: number;
  comment: string;
  date: string;
}

const key = (slug: string) => `ssr-reviews:${slug}`;

export function useLocalReviews(slug: string) {
  const [items, setItems] = useState<LocalReview[]>([]);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key(slug));
      setItems(raw ? (JSON.parse(raw) as LocalReview[]) : []);
    } catch {
      setItems([]);
    }
  }, [slug]);
  const add = (r: LocalReview) => {
    const next = [r, ...items];
    setItems(next);
    localStorage.setItem(key(slug), JSON.stringify(next));
  };
  return { items, add };
}

export function ProductReviewForm({ slug, onAdded }: { slug: string; onAdded?: () => void }) {
  const { add } = useLocalReviews(slug);
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [hover, setHover] = useState(0);
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;
    add({
      name: name.trim(),
      rating,
      comment: comment.trim(),
      date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }),
    });
    setName("");
    setComment("");
    setRating(5);
    setDone(true);
    onAdded?.();
    setTimeout(() => setDone(false), 3000);
  };

  return (
    <form onSubmit={submit} className="rounded-2xl border border-border bg-card p-6 space-y-4">
      <h3 className="font-display text-lg font-bold text-primary">Write a review</h3>
      <div>
        <Label htmlFor="rev-name">Name</Label>
        <Input id="rev-name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
      </div>
      <div>
        <Label>Rating</Label>
        <div className="mt-2 flex gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onMouseEnter={() => setHover(n)}
              onMouseLeave={() => setHover(0)}
              onClick={() => setRating(n)}
              aria-label={`${n} star`}
            >
              <Star
                className={cn(
                  "h-6 w-6 transition",
                  n <= (hover || rating) ? "fill-accent text-accent" : "text-muted-foreground/40",
                )}
              />
            </button>
          ))}
        </div>
      </div>
      <div>
        <Label htmlFor="rev-comment">Comment</Label>
        <Textarea
          id="rev-comment"
          required
          rows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share your experience..."
        />
      </div>
      <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90">
        Submit review
      </Button>
      {done && <p className="text-sm text-accent">Thanks! Your review was saved.</p>}
    </form>
  );
}
