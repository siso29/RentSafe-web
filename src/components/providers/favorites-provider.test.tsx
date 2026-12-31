import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it } from "vitest";
import {
  FavoritesProvider,
  useFavorites,
} from "@/components/providers/favorites-provider";

const wrapper = ({ children }: { children: ReactNode }) => (
  <FavoritesProvider>{children}</FavoritesProvider>
);

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear: () => store.clear(),
    getItem: (key: string) => store.get(key) ?? null,
    key: (index: number) => Array.from(store.keys())[index] ?? null,
    removeItem: (key: string) => {
      store.delete(key);
    },
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
  };
}

describe("FavoritesProvider", () => {
  beforeEach(() => {
    Object.defineProperty(window, "localStorage", {
      value: createMemoryStorage(),
      configurable: true,
    });
  });

  it("starts inactive and toggles favorites cleanly", () => {
    const { result } = renderHook(() => useFavorites(), { wrapper });
    expect(result.current.isFavorite("sample-1")).toBe(false);

    act(() => {
      result.current.toggleFavorite("sample-1");
    });
    expect(result.current.isFavorite("sample-1")).toBe(true);

    act(() => {
      result.current.toggleFavorite("sample-1");
    });
    expect(result.current.isFavorite("sample-1")).toBe(false);
  });
});
