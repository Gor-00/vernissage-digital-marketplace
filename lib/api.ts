import { artworks, artists, brands } from "@/data/mockData";
import {
  Artist,
  Artwork,
  ArtworksQuery,
  Brand,
  FavoritesResponse,
  LikesResponse,
  PaginatedResponse,
  ToggleStateResponse,
} from "@/types";

const FAVORITES_KEY = "vernissage:favorites";
const LIKES_KEY = "vernissage:likes";
const LIKED_STATE_KEY = "vernissage:liked-state";

function isBrowser() {
  return typeof window !== "undefined";
}

function readJson<T>(key: string, fallback: T): T {
  if (!isBrowser()) {
    return fallback;
  }

  const raw = localStorage.getItem(key);
  if (!raw) {
    return fallback;
  }

  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T) {
  if (!isBrowser()) {
    return;
  }
  localStorage.setItem(key, JSON.stringify(value));
}

function withRuntimeLikes(list: Artwork[]): Artwork[] {
  const likes = readJson<Record<string, number>>(LIKES_KEY, {});
  return list.map((item) => ({ ...item, likes: likes[item.id] ?? item.likes }));
}

function sortArtworks(list: Artwork[], sortBy: ArtworksQuery["sortBy"]): Artwork[] {
  if (sortBy === "Most liked") {
    return [...list].sort((a, b) => b.likes - a.likes);
  }

  if (sortBy === "Popular") {
    return [...list].sort((a, b) => Number(b.isPopular) - Number(a.isPopular));
  }

  return [...list].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function getArtworks(query: ArtworksQuery = {}): Promise<PaginatedResponse<Artwork>> {
  const {
    page = 1,
    pageSize = 9,
    category = "",
    material = "",
    author = "",
    sortBy = "New",
  } = query;

  let list = withRuntimeLikes(artworks).filter((item) => {
    const categoryOk = !category || item.category === category;
    const materialOk = !material || item.material === material;
    const authorOk = !author || item.authorName === author;
    return categoryOk && materialOk && authorOk;
  });

  list = sortArtworks(list, sortBy);

  const start = (page - 1) * pageSize;
  const end = start + pageSize;

  await new Promise((resolve) => setTimeout(resolve, 220));

  return {
    items: list.slice(start, end),
    page,
    pageSize,
    total: list.length,
    hasMore: end < list.length,
  };
}

export async function getArtistById(id: string): Promise<Artist | null> {
  await new Promise((resolve) => setTimeout(resolve, 120));
  return artists.find((artist) => artist.id === id) ?? null;
}

export async function getBrandById(id: string): Promise<Brand | null> {
  await new Promise((resolve) => setTimeout(resolve, 120));
  return brands.find((brand) => brand.id === id) ?? null;
}

export async function getFavorites(): Promise<FavoritesResponse> {
  return { favorites: readJson<string[]>(FAVORITES_KEY, []) };
}

export async function toggleFavorite(artworkId: string): Promise<ToggleStateResponse> {
  const favorites = readJson<string[]>(FAVORITES_KEY, []);
  const exists = favorites.includes(artworkId);
  const next = exists ? favorites.filter((id) => id !== artworkId) : [...favorites, artworkId];
  writeJson(FAVORITES_KEY, next);
  return { id: artworkId, active: !exists };
}

export async function getLikes(): Promise<LikesResponse> {
  return { likesByArtworkId: readJson<Record<string, number>>(LIKES_KEY, {}) };
}

export async function toggleLike(artworkId: string, baseLikes = 0): Promise<{ likes: number; liked: boolean }> {
  const likesByArtworkId = readJson<Record<string, number>>(LIKES_KEY, {});
  const likedStateByArtworkId = readJson<Record<string, boolean>>(LIKED_STATE_KEY, {});
  const isLiked = Boolean(likedStateByArtworkId[artworkId]);

  const currentLikes = likesByArtworkId[artworkId] ?? baseLikes;
  const nextLikes = isLiked ? Math.max(baseLikes, currentLikes - 1) : currentLikes + 1;

  likesByArtworkId[artworkId] = nextLikes;
  likedStateByArtworkId[artworkId] = !isLiked;

  writeJson(LIKES_KEY, likesByArtworkId);
  writeJson(LIKED_STATE_KEY, likedStateByArtworkId);

  return { likes: nextLikes, liked: !isLiked };
}

export async function getLikedState(artworkId: string): Promise<boolean> {
  const likedStateByArtworkId = readJson<Record<string, boolean>>(LIKED_STATE_KEY, {});
  return Boolean(likedStateByArtworkId[artworkId]);
}
