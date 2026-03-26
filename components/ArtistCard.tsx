import Image from "next/image";
import Link from "next/link";
import { Artist } from "@/types";

interface ArtistCardProps {
  artist: Artist;
}

export default function ArtistCard({ artist }: ArtistCardProps) {
  return (
    <article className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="relative h-36 w-full overflow-hidden rounded-lg">
        <Image
          src={artist.avatar}
          alt={artist.name}
          fill
          loading="lazy"
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
      </div>
      <h3 className="mt-3 text-lg font-semibold text-zinc-900">{artist.name}</h3>
      <p className="mt-1 line-clamp-2 text-sm text-zinc-600">{artist.bio}</p>
      <Link href={`/artists/${artist.id}`} className="mt-3 inline-block text-sm font-medium hover:underline">
        View profile
      </Link>
    </article>
  );
}
