export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  accent: string;
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Everyday running sneakers.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    accent: "#6c8cff",
    description: "Lightweight running shoes with a comfortable design.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep bass.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#a06cff",
    description: "Compact earbuds with noise cancellation.",
    specs: ["Active noise cancel", "8h battery", "USB-C case", "IPX4"],
  },
  {
    id: "smart-watch",
    name: "Smart Watch",
    tagline: "Your fitness companion.",
    price: 149,
    category: "Wearables",
    emoji: "⌚",
    accent: "#55b89a",
    description: "Track your fitness and daily activities.",
    specs: ["Heart rate monitor", "Sleep tracking", "Water resistant"],
  },
  {
    id: "power-bank",
    name: "Power Bank",
    tagline: "Power wherever you go.",
    price: 49,
    category: "Gadgets",
    emoji: "🔋",
    accent: "#e6a15c",
    description: "Portable charging for your everyday devices.",
    specs: ["20000mAh", "Fast charging", "USB-C"],
  },
  {
    id: "street-kicks",
    name: "Street Kicks",
    tagline: "Style meets comfort.",
    price: 99,
    category: "Sneakers",
    emoji: "👟",
    accent: "#e87979",
    description: "Stylish sneakers designed for everyday wear.",
    specs: ["Rubber sole", "Breathable fabric", "Lightweight"],
  },
  {
    id: "studio-headphones",
    name: "Studio Headphones",
    tagline: "Experience every detail.",
    price: 179,
    category: "Audio",
    emoji: "🎵",
    accent: "#9c83d9",
    description: "Premium headphones for immersive listening.",
    specs: ["Noise cancellation", "30h battery", "Wireless"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}