import { Artwork, Artist, Brand } from "@/types";

export const artists: Artist[] = [
  {
    id: "artist-1",
    name: "Lena Moroz",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600",
    bio: "Contemporary painter inspired by urban geometry.",
    categories: ["Painting", "Abstract"],
    materials: ["Acrylic", "Canvas"],
    followers: 1200,
  },
  {
    id: "artist-2",
    name: "Owen Park",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600",
    bio: "Mixed-media artist exploring light and texture.",
    categories: ["Mixed Media", "Photography"],
    materials: ["Paper", "Ink", "Resin"],
    followers: 980,
  },
];

export const brands: Brand[] = [
  {
    id: "brand-1",
    name: "Atelier Nova",
    logo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600",
    description: "Design studio creating collectible digital and physical art.",
    categories: ["Digital Art", "Design"],
    website: "https://example.com/atelier-nova",
    followers: 4500,
  },
  {
    id: "brand-2",
    name: "Chromatic House",
    logo: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600",
    description: "Brand-led collaborations with emerging artists.",
    categories: ["Collaboration", "Fashion Art"],
    website: "https://example.com/chromatic-house",
    followers: 3300,
  },
];

const baseArtworks: Artwork[] = [
  {
    id: "art-1",
    title: "Neon District",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=1200",
    authorId: "artist-1",
    authorName: "Lena Moroz",
    authorType: "artist",
    category: "Painting",
    material: "Acrylic",
    likes: 220,
    createdAt: "2026-01-02T10:00:00.000Z",
    isPopular: true,
  },
  {
    id: "art-2",
    title: "Static Bloom",
    image: "https://images.unsplash.com/photo-1578301978069-363f32c8d63b?w=1200",
    authorId: "brand-1",
    authorName: "Atelier Nova",
    authorType: "brand",
    category: "Digital Art",
    material: "3D Render",
    likes: 180,
    createdAt: "2026-02-11T14:00:00.000Z",
    isPopular: true,
  },
  {
    id: "art-3",
    title: "Paper Echo",
    image: "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?w=1200",
    authorId: "artist-2",
    authorName: "Owen Park",
    authorType: "artist",
    category: "Mixed Media",
    material: "Paper",
    likes: 96,
    createdAt: "2026-03-08T08:00:00.000Z",
    isPopular: false,
  },
  {
    id: "art-4",
    title: "Spectrum Archive",
    image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=1200",
    authorId: "brand-2",
    authorName: "Chromatic House",
    authorType: "brand",
    category: "Design",
    material: "Digital Print",
    likes: 145,
    createdAt: "2026-03-13T12:00:00.000Z",
    isPopular: false,
  },
];

export const artworks: Artwork[] = Array.from({ length: 36 }, (_, index) => {
  const seed = baseArtworks[index % baseArtworks.length];

  return {
    ...seed,
    id: `${seed.id}-${index + 1}`,
    title: `${seed.title} #${index + 1}`,
    likes: seed.likes + index * 3,
    createdAt: new Date(Date.now() - index * 1000 * 60 * 60 * 24).toISOString(),
    isPopular: index % 2 === 0,
  };
});

export const categories = Array.from(new Set(artworks.map((artwork) => artwork.category)));
export const materials = Array.from(new Set(artworks.map((artwork) => artwork.material)));
export const authors = Array.from(new Set(artworks.map((artwork) => artwork.authorName)));
