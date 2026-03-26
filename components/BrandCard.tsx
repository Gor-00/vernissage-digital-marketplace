import Image from "next/image";
import Link from "next/link";
import { Brand } from "@/types";

interface BrandCardProps {
  brand: Brand;
}

export default function BrandCard({ brand }: BrandCardProps) {
  return (
    <article className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="relative h-36 w-full overflow-hidden rounded-lg">
        <Image
          src={brand.logo}
          alt={brand.name}
          fill
          loading="lazy"
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
        />
      </div>
      <h3 className="mt-3 text-lg font-semibold text-zinc-900">{brand.name}</h3>
      <p className="mt-1 line-clamp-2 text-sm text-zinc-600">{brand.description}</p>
      <Link href={`/brands/${brand.id}`} className="mt-3 inline-block text-sm font-medium hover:underline">
        View profile
      </Link>
    </article>
  );
}
