import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Artwork } from "@/types";

const NEW_TAG_THRESHOLD_MS = 1000 * 60 * 60 * 24 * 7;
const NEW_TAG_REFERENCE_TIME = Date.now();

interface ArtworkCardProps {
  artwork: Artwork;
  isFavorite: boolean;
  isLiked: boolean;
  onToggleFavorite: (artworkId: string) => void;
  onToggleLike: (artworkId: string, baseLikes: number) => void;
}

function HeartIcon({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill={active ? "currentColor" : "none"} stroke="currentColor">
      <path
        d="M12 21s-7.2-4.5-9.3-8.8C1.2 9.2 2.7 5.8 6.2 5.2 8.3 4.9 10.2 6 11.3 7.4c.4.5 1 .5 1.4 0C13.8 6 15.7 4.9 17.8 5.2c3.5.6 5 4 3.5 7-2.1 4.3-9.3 8.8-9.3 8.8Z"
        strokeWidth="1.7"
      />
    </svg>
  );
}

export default function ArtworkCard({
  artwork,
  isFavorite,
  isLiked,
  onToggleFavorite,
  onToggleLike,
}: ArtworkCardProps) {
  const authorHref = artwork.authorType === "artist" ? `/artists/${artwork.authorId}` : `/brands/${artwork.authorId}`;
  const isNew = NEW_TAG_REFERENCE_TIME - new Date(artwork.createdAt).getTime() < NEW_TAG_THRESHOLD_MS;

  return (
    <motion.article
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.2 }}
      className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm"
    >
      <div className="relative h-52 w-full overflow-hidden sm:h-56">
        <Image
          src={artwork.image}
          alt={artwork.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute left-3 top-3 flex gap-2">
          {artwork.isPopular && (
            <span className="rounded-full bg-amber-400 px-2 py-1 text-xs font-semibold text-zinc-900">Popular</span>
          )}
          {isNew && (
            <span className="rounded-full bg-emerald-500 px-2 py-1 text-xs font-semibold text-white">New</span>
          )}
        </div>
      </div>

      <div className="space-y-3 p-4">
        <h3 className="line-clamp-1 text-lg font-semibold text-zinc-900">{artwork.title}</h3>
        <p className="text-sm text-zinc-600">
          by{" "}
          <Link href={authorHref} className="font-medium text-zinc-800 hover:underline">
            {artwork.authorName}
          </Link>
        </p>

        <div className="flex items-center justify-between gap-2 pt-1">
          <Link href={`/artworks/${artwork.id}`} className="text-sm font-medium text-zinc-700 hover:text-zinc-900">
            View details
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              title={isLiked ? "Remove like" : "Like artwork"}
              onClick={() => onToggleLike(artwork.id, artwork.likes)}
              className={`rounded-full border px-2.5 py-1.5 text-xs font-medium transition ${
                isLiked
                  ? "border-rose-300 bg-rose-50 text-rose-700"
                  : "border-zinc-300 text-zinc-700 hover:bg-zinc-50"
              }`}
            >
              {isLiked ? "Liked" : "Like"} {artwork.likes}
            </button>

            <motion.button
              type="button"
              title={isFavorite ? "Remove from favorites" : "Add to favorites"}
              whileTap={{ scale: 0.85 }}
              animate={isFavorite ? { scale: [1, 1.15, 1] } : { scale: 1 }}
              onClick={() => onToggleFavorite(artwork.id)}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-medium transition ${
                isFavorite
                  ? "bg-zinc-900 text-white"
                  : "border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50"
              }`}
            >
              <HeartIcon active={isFavorite} />
              {isFavorite ? "Favorited" : "Favorite"}
            </motion.button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
