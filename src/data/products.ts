export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  accent: string;
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: "aurora-x",
    name: "Aurora X Pro",
    category: "Premium Devices",
    price: 249,
    description:
      "Machined aluminum body with ceramic coil technology and adaptive airflow control.",
    image: "/images/products/aurora-x-pro.png",
    accent: "#a855f7",
    featured: true,
  },
  {
    id: "nova-elite",
    name: "Nova Elite",
    category: "Flagship Series",
    price: 189,
    description:
      "Sleek graphite finish with precision temperature regulation and whisper-quiet operation.",
    image: "/images/products/nova-elite.png",
    accent: "#60a5fa",
    featured: true,
  },
  {
    id: "eclipse-mini",
    name: "Eclipse Mini",
    category: "Compact Collection",
    price: 129,
    description:
      "Pocket-sized luxury with extended battery life and magnetic charging dock.",
    image: "/images/products/eclipse-mini.png",
    accent: "#c084fc",
  },
  {
    id: "phantom-s",
    name: "Phantom S",
    category: "Stealth Edition",
    price: 299,
    description:
      "Matte black titanium construction with holographic LED accent ring.",
    image: "/images/products/phantom-s.png",
    accent: "#818cf8",
    featured: true,
  },
  {
    id: "zenith-flow",
    name: "Zenith Flow",
    category: "Artisan Line",
    price: 219,
    description:
      "Hand-polished stainless steel with customizable vapor density profiles.",
    image: "/images/products/zenith-flow.png",
    accent: "#e2e8f0",
  },
  {
    id: "lunar-pod",
    name: "Lunar Pod",
    category: "Pod Systems",
    price: 89,
    description:
      "Ultra-lightweight design with leak-proof architecture and rapid charge.",
    image: "/images/products/lunar-pod.png",
    accent: "#34d399",
  },
];
