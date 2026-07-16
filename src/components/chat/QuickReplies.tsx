// components/chat/QuickReplies.tsx
import { motion } from "framer-motion";
import { 
  Package, 
  IndianRupee, 
  Truck, 
  MapPin, 
  Phone, 
  MessageCircle, 
  Building2 
} from "lucide-react";

interface QuickRepliesProps {
  onReply: (text: string) => void;
}

const quickReplies = [
  { icon: Package, label: "Products", value: "Products" },
  { icon: IndianRupee, label: "Price List", value: "Price List" },
  { icon: Truck, label: "Delivery", value: "Delivery" },
  { icon: MapPin, label: "Location", value: "Location" },
  { icon: Phone, label: "Contact", value: "Contact" },
  { icon: MessageCircle, label: "WhatsApp", value: "WhatsApp" },
  { icon: Building2, label: "About Company", value: "About Company" },
];

export function QuickReplies({ onReply }: QuickRepliesProps) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1 },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="flex flex-wrap gap-2"
    >
      {quickReplies.map((reply) => (
        <motion.button
          key={reply.label}
          variants={item}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onReply(reply.value)}
          className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-50 to-orange-50 px-3 py-1.5 text-xs font-medium text-gray-700 shadow-sm transition-all hover:shadow-md border border-blue-100/50"
        >
          <reply.icon className="h-3.5 w-3.5 text-blue-600" />
          {reply.label}
        </motion.button>
      ))}
    </motion.div>
  );
}