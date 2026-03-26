export type AuthorType = "artist" | "brand";
export type ArtworkSort = "Popular" | "New" | "Most liked";

export interface Artist {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  categories: string[];
  materials: string[];
  followers: number;
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
  description: string;
  categories: string[];
  website: string;
  followers: number;
}

export interface Artwork {
  id: string;
  title: string;
  image: string;
  authorId: string;
  authorName: string;
  authorType: AuthorType;
  category: string;
  material: string;
  likes: number;
  createdAt: string;
  isPopular: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "collector" | "artist" | "brand";
  favoriteArtworkIds: string[];
}

export interface ArtworkFilters {
  category?: string;
  material?: string;
  author?: string;
  sortBy?: ArtworkSort;
}

export interface PaginatedResponse<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
  hasMore: boolean;
}

export interface ArtworksQuery extends ArtworkFilters {
  page?: number;
  pageSize?: number;
}

export interface ToggleStateResponse {
  id: string;
  active: boolean;
}

export interface LikesResponse {
  likesByArtworkId: Record<string, number>;
}

export interface FavoritesResponse {
  favorites: string[];
}
