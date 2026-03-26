import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import ArtworkCard from "@/components/ArtworkCard";
import { getArtworks, getBrandById, getFavorites, getLikedState, toggleFavorite, toggleLike } from "@/lib/api";
import { Artwork, Brand } from "@/types";

export default function BrandProfilePage() {
  const router = useRouter();
  const brandId = router.query.id as string;

  const [brand, setBrand] = useState<Brand | null>(null);
  const [brandArtworks, setBrandArtworks] = useState<Artwork[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [likedByArtworkId, setLikedByArtworkId] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!brandId) {
      return;
    }

    async function loadBrandPage() {
      const [brandData, artworksData, favoriteData] = await Promise.all([
        getBrandById(brandId),
        getArtworks({ author: "", page: 1, pageSize: 200 }),
        getFavorites(),
      ]);

      setBrand(brandData);
      const filtered = artworksData.items.filter((item) => item.authorId === brandId && item.authorType === "brand");
      setBrandArtworks(filtered);
      setFavorites(favoriteData.favorites);

      const likedEntries = await Promise.all(filtered.map(async (item) => [item.id, await getLikedState(item.id)] as const));
      setLikedByArtworkId(Object.fromEntries(likedEntries));
    }

    void loadBrandPage();
  }, [brandId]);

  async function onToggleFavorite(artworkId: string) {
    const next = await toggleFavorite(artworkId);
    setFavorites((prev) => (next.active ? [...new Set([...prev, artworkId])] : prev.filter((id) => id !== artworkId)));
  }

  async function onToggleLike(artworkId: string, baseLikes: number) {
    const response = await toggleLike(artworkId, baseLikes);
    setLikedByArtworkId((prev) => ({ ...prev, [artworkId]: response.liked }));
    setBrandArtworks((prev) => prev.map((item) => (item.id === artworkId ? { ...item, likes: response.likes } : item)));
  }

  if (!brand) {
    return <p className="rounded-xl border border-zinc-200 bg-white p-6 text-zinc-600">Brand not found.</p>;
  }

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
        <div className="relative h-48 w-full sm:h-56">
          <Image src={brand.logo} alt={brand.name} fill loading="lazy" sizes="100vw" className="object-cover" />
        </div>
        <div className="space-y-2 p-5">
          <h1 className="text-2xl font-bold text-zinc-900 md:text-3xl">{brand.name}</h1>
          <p className="text-zinc-600">{brand.description}</p>
          <a href={brand.website} className="inline-block text-sm text-blue-600 hover:underline">
            Visit website
          </a>
          <p className="text-sm text-zinc-500">Followers: {brand.followers}</p>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold">Artworks</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {brandArtworks.map((artwork) => (
            <ArtworkCard
              key={artwork.id}
              artwork={artwork}
              isFavorite={favorites.includes(artwork.id)}
              isLiked={Boolean(likedByArtworkId[artwork.id])}
              onToggleFavorite={onToggleFavorite}
              onToggleLike={onToggleLike}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
