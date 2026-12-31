"use client";

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";

const STORAGE_KEY = "rentsafe.preview.favorites.v1";
const EMPTY_FAVORITES: string[] = [];

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedParsed: string[] = EMPTY_FAVORITES;

function readFavoritesSnapshot(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedParsed;
    }
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_FAVORITES;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw);
    cachedParsed = Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : EMPTY_FAVORITES;
    return cachedParsed;
  } catch {
    return EMPTY_FAVORITES;
  }
}

function getServerSnapshot(): string[] {
  return EMPTY_FAVORITES;
}

function subscribe(callback: () => void): () => void {
  listeners.add(callback);

  function handleStorage(event: StorageEvent) {
    if (event.key === STORAGE_KEY) {
      cachedRaw = null;
      callback();
    }
  }

  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function notifyListeners() {
  for (const listener of listeners) {
    listener();
  }
}

interface FavoritesContextValue {
  favoriteIds: string[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

/**
 * Shared local preview favorites state (NOT account-synced or backend-persisted).
 * Uses useSyncExternalStore for SSR-safe hydration without cascading effect renders.
 */
export function FavoritesProvider({ children }: { children: ReactNode }) {
  const favoriteIds = useSyncExternalStore(
    subscribe,
    readFavoritesSnapshot,
    getServerSnapshot,
  );

  const isFavorite = useCallback(
    (id: string) => favoriteIds.includes(id),
    [favoriteIds],
  );

  const toggleFavorite = useCallback((id: string) => {
    const current = readFavoritesSnapshot();
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    const serialized = JSON.stringify(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, serialized);
    } catch {
      // Ignore storage write errors gracefully.
    }
    cachedRaw = serialized;
    cachedParsed = next;
    notifyListeners();
  }, []);

  return (
    <FavoritesContext.Provider
      value={{ favoriteIds, isFavorite, toggleFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites(): FavoritesContextValue {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used inside a FavoritesProvider");
  }
  return context;
}
