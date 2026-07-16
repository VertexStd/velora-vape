export interface Review {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  avatar: string;
}

export const reviews: Review[] = [
  {
    id: "1",
    name: "Marcus Chen",
    role: "Verified Customer",
    rating: 5,
    text: "The Aurora X Pro is in a league of its own. The build quality rivals high-end electronics brands. VELORA's attention to detail is unmatched.",
    avatar: "MC",
  },
  {
    id: "2",
    name: "Sofia Laurent",
    role: "Premium Member",
    rating: 5,
    text: "Walking into their store feels like entering a luxury boutique. The staff is knowledgeable, and every product feels meticulously curated.",
    avatar: "SL",
  },
  {
    id: "3",
    name: "James Whitfield",
    role: "Verified Customer",
    rating: 5,
    text: "I've tried dozens of devices over the years. Nothing comes close to the Phantom S. The vapor quality and design are absolutely exceptional.",
    avatar: "JW",
  },
  {
    id: "4",
    name: "Elena Vasquez",
    role: "Loyal Client",
    rating: 5,
    text: "From the unboxing experience to daily use, everything screams premium. VELORA has redefined what a vape shop can be.",
    avatar: "EV",
  },
  {
    id: "5",
    name: "David Okonkwo",
    role: "Verified Customer",
    rating: 5,
    text: "The online experience mirrors the in-store luxury. Fast shipping, beautiful packaging, and products that exceed expectations every time.",
    avatar: "DO",
  },
];
