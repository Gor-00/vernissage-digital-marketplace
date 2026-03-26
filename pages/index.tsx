import { useEffect, useMemo, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import ArtworkCard from "@/components/ArtworkCard";
import FilterBar from "@/components/FilterBar";
import { authors, categories, materials } from "@/data/mockData";
import { getArtworks, getFavorites, getLikedState, toggleFavorite, toggleLike } from "@/lib/api";
import { Artwork, ArtworkSort } from "@/types";

const PAGE_SIZE = 9;

export default function HomePage() {
  const [category, setCategory] = useState("");
  const [material, setMaterial] = useState("");
  const [author, setAuthor] = useState("");
  const [sortBy, setSortBy] = useState<ArtworkSort>("New");

  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [likedByArtworkId, setLikedByArtworkId] = useState<Record<string, boolean>>({});

  const filters = useMemo(
    () => ({ category, material, author, sortBy }),
    [author, category, material, sortBy],
  );

  useEffect(() => {
    async function hydrate() {
      const [favoritesData, pageOne] = await Promise.all([
        getFavorites(),
        getArtworks({ ...filters, page: 1, pageSize: PAGE_SIZE }),
      ]);

      setFavorites(favoritesData.favorites);
      setArtworks(pageOne.items);
      setPage(1);
      setHasMore(pageOne.hasMore);

      const likedEntries = await Promise.all(
        pageOne.items.map(async (item) => [item.id, await getLikedState(item.id)] as const),
      );
      setLikedByArtworkId(Object.fromEntries(likedEntries));
    }

    void hydrate();
  }, [filters]);

  async function fetchMoreArtworks() {
    const nextPage = page + 1;
    const response = await getArtworks({ ...filters, page: nextPage, pageSize: PAGE_SIZE });
    setArtworks((prev) => [...prev, ...response.items]);
    setPage(nextPage);
    setHasMore(response.hasMore);

    const likedEntries = await Promise.all(
      response.items.map(async (item) => [item.id, await getLikedState(item.id)] as const),
    );
    setLikedByArtworkId((prev) => ({ ...prev, ...Object.fromEntries(likedEntries) }));
  }

  async function onToggleFavorite(artworkId: string) {
    const next = await toggleFavorite(artworkId);
    setFavorites((prev) =>
      next.active ? [...new Set([...prev, artworkId])] : prev.filter((id) => id !== artworkId),
    );
  }

  async function onToggleLike(artworkId: string, baseLikes: number) {
    const response = await toggleLike(artworkId, baseLikes);
    setLikedByArtworkId((prev) => ({ ...prev, [artworkId]: response.liked }));
    setArtworks((prev) => prev.map((item) => (item.id === artworkId ? { ...item, likes: response.likes } : item)));
  }

  return (
    <div className="space-y-6">
      <section className="space-y-2">
        <h1 className="text-2xl font-black tracking-tight text-zinc-900 md:text-4xl">Discover Artworks</h1>
        <p className="max-w-2xl text-sm text-zinc-600 md:text-base">
          Explore creations from artists and brands. Scroll to seamlessly load more pieces.
        </p>
      </section>

      <FilterBar
        category={category}
        material={material}
        author={author}
        sortBy={sortBy}
        categories={categories}
        materials={materials}
        authors={authors}
        onCategoryChange={setCategory}
        onMaterialChange={setMaterial}
        onAuthorChange={setAuthor}
        onSortChange={setSortBy}
        onClearFilters={() => {
          setCategory("");
          setMaterial("");
          setAuthor("");
          setSortBy("New");
        }}
      />

      <InfiniteScroll
        dataLength={artworks.length}
        next={fetchMoreArtworks}
        hasMore={hasMore}
        loader={<p className="py-4 text-center text-sm text-zinc-500">Loading more artworks...</p>}
        endMessage={<p className="py-4 text-center text-sm text-zinc-500">End of collection.</p>}
      >
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {artworks.map((artwork) => (
            <ArtworkCard
              key={artwork.id}
              artwork={artwork}
              isFavorite={favorites.includes(artwork.id)}
              isLiked={Boolean(likedByArtworkId[artwork.id])}
              onToggleFavorite={onToggleFavorite}
              onToggleLike={onToggleLike}
            />
          ))}
        </section>
      </InfiniteScroll>
    </div>
  );
}
