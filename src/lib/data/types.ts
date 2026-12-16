/**
 * Tipos de domínio da Allnexa.
 * Foram pensados para corresponder às futuras tabelas no Supabase
 * (categories, locations, providers, opportunities).
 */

export type CategoryIconName =
  | "sparkles"
  | "heart-pulse"
  | "flower"
  | "dumbbell"
  | "utensils"
  | "bed"
  | "ticket"
  | "graduation-cap"
  | "paw-print"
  | "car"
  | "house"
  | "camera"
  | "spray-can"
  | "party-popper"
  | "monitor"
  | "briefcase"
  | "hand-heart";

export interface Category {
  slug: string;
  name: string;
  description: string;
  icon: CategoryIconName;
}

export interface Location {
  slug: string;
  name: string;
}

export type ProviderType = "empresa" | "profissional";

export interface Provider {
  id: string;
  name: string;
  type: ProviderType;
  categorySlug: string;
  locationSlug: string;
  city: string;
  description: string;
  services: string[];
  rating: number;
  reviewCount: number;
  /** Preço indicativo mínimo, em euros. */
  startingPrice: number | null;
  verified: boolean;
  acceptsQuotes: boolean;
  /** Indica que o registo é fictício (dados de demonstração). */
  isDemo: true;
}

export type OpportunityKind = "vaga" | "promocao";

export interface Opportunity {
  id: string;
  title: string;
  kind: OpportunityKind;
  providerId: string;
  providerName: string;
  categorySlug: string;
  locationSlug: string;
  city: string;
  /** Texto de apresentação do horário (ex.: "Hoje · 18:30"). */
  whenLabel: string;
  originalPrice: number;
  price: number;
  spotsLeft: number;
  isDemo: true;
}

export interface SearchFilters {
  query?: string;
  location?: string;
  category?: string;
}
