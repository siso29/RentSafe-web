import { apiFetch } from "@/lib/api/client";

export type ApiUserRole = "TENANT" | "LANDLORD" | "ADMIN";
export type ApiPropertyType = "APARTMENT" | "HOUSE" | "ROOM" | "STUDIO";
export type ApiPropertyStatus =
  | "DRAFT"
  | "AVAILABLE"
  | "RESERVED"
  | "RENTED"
  | "ARCHIVED";

export interface ApiUser {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  role: ApiUserRole;
  createdAt: string;
}

export interface ApiAuthResponse {
  user: ApiUser;
  accessToken: string;
}

export interface ApiProperty {
  id: string;
  ownerId: string;
  title: string;
  description: string;
  propertyType: ApiPropertyType;
  monthlyRent: string;
  city: string;
  area: string;
  bedrooms: number;
  bathrooms: number;
  furnished: "UNFURNISHED" | "SEMI_FURNISHED" | "FURNISHED";
  status: ApiPropertyStatus;
  images: { id: string; storageKey: string; position: number }[];
  owner: { id: string; fullName: string };
  createdAt: string;
  updatedAt: string;
}

export interface ApiPaginatedProperties {
  data: ApiProperty[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ApiTenantApplication {
  id: string;
  propertyId: string;
  status: "PENDING" | "ACCEPTED" | "REJECTED" | "WITHDRAWN";
  message: string | null;
  createdAt: string;
  property?: {
    id: string;
    title: string;
    city: string;
    area: string;
    monthlyRent: string;
  };
}

export interface ApiLandlordApplication {
  id: string;
  propertyId: string;
  tenantId: string;
  status: "PENDING" | "ACCEPTED" | "REJECTED" | "WITHDRAWN";
  message: string | null;
  createdAt: string;
  property?: {
    id: string;
    title: string;
    city: string;
    area: string;
  };
  tenant?: {
    id: string;
    fullName: string;
    email: string;
  };
}

export interface ApiCreatePropertyPayload {
  title: string;
  description: string;
  propertyType: ApiPropertyType;
  monthlyRent: number;
  city: string;
  area: string;
  bedrooms: number;
  bathrooms: number;
  furnished: "UNFURNISHED" | "SEMI_FURNISHED" | "FURNISHED";
}

export interface ApiAdminOverview {
  totalProperties: number;
  registeredUsers: number;
  pendingApplications: number;
}

export interface ApiRecommendationItem {
  property: ApiProperty;
  score: number;
  breakdown: {
    budget: number;
    location: number;
    propertyType: number;
    bedrooms: number;
  };
  reasons: string[];
}

export interface ApiRecommendationResponse {
  algorithm: string;
  weights: {
    budget: number;
    location: number;
    propertyType: number;
    bedrooms: number;
  };
  data: ApiRecommendationItem[];
}

export const rentsafeApi = {
  register: (payload: {
    fullName: string;
    email: string;
    phone?: string;
    password: string;
    role: "TENANT" | "LANDLORD";
  }) =>
    apiFetch<ApiAuthResponse>("/auth/register", {
      method: "POST",
      body: payload,
    }),

  login: (payload: { email: string; password: string }) =>
    apiFetch<ApiAuthResponse>("/auth/login", {
      method: "POST",
      body: payload,
    }),

  me: (token: string) => apiFetch<ApiUser>("/auth/me", { token }),

  listProperties: (params: URLSearchParams) => {
    const qs = params.toString();
    return apiFetch<ApiPaginatedProperties>(
      qs ? `/properties?${qs}` : "/properties",
    );
  },

  getProperty: (id: string) => apiFetch<ApiProperty>(`/properties/${id}`),

  createProperty: (payload: ApiCreatePropertyPayload, token: string) =>
    apiFetch<ApiProperty>("/properties", {
      method: "POST",
      token,
      body: payload,
    }),

  getRecommendations: (params: URLSearchParams) => {
    const qs = params.toString();
    return apiFetch<ApiRecommendationResponse>(
      qs ? `/recommendations?${qs}` : "/recommendations",
    );
  },

  addFavorite: (propertyId: string, token: string) =>
    apiFetch(`/favorites/${propertyId}`, { method: "POST", token }),

  removeFavorite: (propertyId: string, token: string) =>
    apiFetch<void>(`/favorites/${propertyId}`, { method: "DELETE", token }),

  submitApplication: (propertyId: string, message: string, token: string) =>
    apiFetch(`/properties/${propertyId}/applications`, {
      method: "POST",
      token,
      body: { message },
    }),

  listTenantApplications: (token: string) =>
    apiFetch<ApiTenantApplication[]>("/tenant/applications", { token }),

  listLandlordApplications: (token: string) =>
    apiFetch<ApiLandlordApplication[]>("/landlord/applications", { token }),

  updateApplicationStatus: (
    id: string,
    status: "ACCEPTED" | "REJECTED",
    token: string,
  ) =>
    apiFetch<ApiLandlordApplication>(`/landlord/applications/${id}/status`, {
      method: "PATCH",
      token,
      body: { status },
    }),

  getAdminOverview: (token: string) =>
    apiFetch<ApiAdminOverview>("/admin/overview", { token }),
};
