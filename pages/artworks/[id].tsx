import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { getArtworks, getFavorites, getLikedState, toggleFavorite, toggleLike } from "@/lib/api";
import { Artwork } from "@/types";

export default function ArtworkPage() {
  const router = useRouter();
  const artworkId = router.query.id as string;

  const [artwork, setArtwork] = useState<Artwork | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    if (!artworkId) {
      return;
    }

    async function loadArtwork() {
      const [list, favorites] = await Promise.all([getArtworks({ page: 1, pageSize: 200 }), getFavorites()]);
      const found = list.items.find((item) => item.id === artworkId) ?? null;
      setArtwork(found);
      setIsFavorite(favorites.favorites.includes(artworkId));
      setIsLiked(await getLikedState(artworkId));
    }

    void loadArtwork();
  }, [artworkId]);

  const authorHref = useMemo(() => {
    if (!artwork) {
      return "#";
    }
    return artwork.authorType === "artist" ? `/artists/${artwork.authorId}` : `/brands/${artwork.authorId}`;
  }, [artwork]);

  async function handleToggleFavorite() {
    if (!artwork) {
      return;
    }
    const response = await toggleFavorite(artwork.id);
    setIsFavorite(response.active);
  }

  async function handleToggleLike() {
    if (!artwork) {
      return;
    }

    const response = await toggleLike(artwork.id, artwork.likes);
    setIsLiked(response.liked);
    setArtwork({ ...artwork, likes: response.likes });
  }

  if (!artwork) {
    return <p className="rounded-xl border border-zinc-200 bg-white p-6 text-zinc-600">Artwork not found.</p>;
  }

  return (
    <div className="space-y-6">
      <div className="relative h-[280px] w-full overflow-hidden rounded-2xl sm:h-[420px]">
        <Image
          src={artwork.image}
          alt={artwork.title}
          fill
          sizes="(max-width: 768px) 100vw, 80vw"
          className="object-cover"
          loading="lazy"
        />
      </div>

      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm md:p-6"
      >
        <h1 className="text-2xl font-bold text-zinc-900 md:text-3xl">{artwork.title}</h1>
        <p className="mt-3 text-zinc-600">Category: {artwork.category}</p>
        <p className="text-zinc-600">Material: {artwork.material}</p>
        <p className="text-zinc-600">Likes: {artwork.likes}</p>

        <p className="mt-4 text-zinc-700">
          Author: <Link href={authorHref} className="font-semibold hover:underline">{artwork.authorName}</Link>
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            title={isLiked ? "Remove like" : "Like artwork"}
            onClick={handleToggleLike}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              isLiked ? "bg-rose-100 text-rose-700" : "bg-zinc-900 text-white hover:bg-zinc-800"
            }`}
          >
            {isLiked ? "Liked" : "Like"}
          </button>
          <button
            type="button"
            title={isFavorite ? "Remove from favorites" : "Add to favorites"}
            onClick={handleToggleFavorite}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              isFavorite ? "bg-zinc-900 text-white" : "border border-zinc-300 text-zinc-700 hover:bg-zinc-50"
            }`}
          >
            {isFavorite ? "Favorited" : "Add to Favorites"}
          </button>
        </div>
      </motion.section>
    </div>
  );
}
