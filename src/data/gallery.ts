export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  span: "tall" | "wide" | "normal";
}

export const galleryImages: GalleryImage[] = [
  {
    id: "1",
    src: "/images/gallery/hero.png",
    alt: "Aurora X Pro flagship device on luxury display pedestal",
    span: "tall",
  },
  {
    id: "2",
    src: "/images/gallery/collection.png",
    alt: "VELORA premium vape device collection lineup",
    span: "wide",
  },
  {
    id: "3",
    src: "/images/gallery/vapor.png",
    alt: "Close-up vape coil with cinematic vapor atmosphere",
    span: "normal",
  },
  {
    id: "4",
    src: "/images/gallery/lifestyle.png",
    alt: "Premium vape device lifestyle shot with ambient smoke",
    span: "normal",
  },
  {
    id: "5",
    src: "/images/gallery/store.png",
    alt: "VELORA luxury boutique retail interior",
    span: "tall",
  },
  {
    id: "6",
    src: "/images/gallery/charging.png",
    alt: "Magnetic charging dock with pod devices",
    span: "wide",
  },
  {
    id: "7",
    src: "/images/gallery/pod.png",
    alt: "Eclipse Mini compact pod system",
    span: "normal",
  },
  {
    id: "8",
    src: "/images/gallery/stealth.png",
    alt: "Phantom S stealth edition with LED accent ring",
    span: "tall",
  },
];
