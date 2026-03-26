import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import ArtworkCard from "@/components/ArtworkCard";
import { getArtistById, getArtworks, getFavorites, getLikedState, toggleFavorite, toggleLike } from "@/lib/api";
import { Artist, Artwork } from "@/types";

export default function ArtistProfilePage() {
  const router = useRouter();
  const artistId = router.query.id as string;

  const [artist, setArtist] = useState<Artist | null>(null);
  const [artistArtworks, setArtistArtworks] = useState<Artwork[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [likedByArtworkId, setLikedByArtworkId] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!artistId) {
      return;
    }

    async function loadArtistPage() {
      const [artistData, artworksData, favoriteData] = await Promise.all([
        getArtistById(artistId),
        getArtworks({ author: "", page: 1, pageSize: 200 }),
        getFavorites(),
      ]);

      setArtist(artistData);
      const filtered = artworksData.items.filter((item) => item.authorId === artistId && item.authorType === "artist");
      setArtistArtworks(filtered);
      setFavorites(favoriteData.favorites);

      const likedEntries = await Promise.all(filtered.map(async (item) => [item.id, await getLikedState(item.id)] as const));
      setLikedByArtworkId(Object.fromEntries(likedEntries));
    }

    void loadArtistPage();
  }, [artistId]);

  async function onToggleFavorite(artworkId: string) {
    const next = await toggleFavorite(artworkId);
    setFavorites((prev) => (next.active ? [...new Set([...prev, artworkId])] : prev.filter((id) => id !== artworkId)));
  }

  async function onToggleLike(artworkId: string, baseLikes: number) {
    const response = await toggleLike(artworkId, baseLikes);
    setLikedByArtworkId((prev) => ({ ...prev, [artworkId]: response.liked }));
    setArtistArtworks((prev) => prev.map((item) => (item.id === artworkId ? { ...item, likes: response.likes } : item)));
  }

  if (!artist) {
    return <p className="rounded-xl border border-zinc-200 bg-white p-6 text-zinc-600">Artist not found.</p>;
  }

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
        <div className="relative h-48 w-full sm:h-56">
          <Image src={artist.avatar} alt={artist.name} fill loading="lazy" sizes="100vw" className="object-cover" />
        </div>
        <div className="space-y-2 p-5">
          <h1 className="text-2xl font-bold text-zinc-900 md:text-3xl">{artist.name}</h1>
          <p className="text-zinc-600">{artist.bio}</p>
          <p className="text-sm text-zinc-500">Followers: {artist.followers}</p>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold">Artworks</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {artistArtworks.map((artwork) => (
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
