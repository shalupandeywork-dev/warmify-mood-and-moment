import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { decodeEntries, STORAGE_KEY, type Entry } from "@/lib/wellness";
import { decodeFavorites, FAVORITES_KEY, toggleFavorite } from "@/lib/wellness-library";
type WellnessState = {
  entries: Entry[];
  save: (entry: Entry) => void;
  clear: () => void;
  storageError: boolean;
  ready: boolean;
  favorites: string[];
  toggleQuote: (id: string) => void;
};
const WellnessContext = createContext<WellnessState | null>(null);
export function WellnessProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  useEffect(() => {
    try {
      setEntries(decodeEntries(localStorage.getItem(STORAGE_KEY)));
      setFavorites(decodeFavorites(localStorage.getItem(FAVORITES_KEY)));
    } catch {
      setStorageError(true);
    }
    setReady(true);
  }, []);
  function save(entry: Entry) {
    const next = [entry, ...entries];
    setEntries(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }
  function clear() {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(FAVORITES_KEY);
      setEntries([]);
      setFavorites([]);
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }
  function toggleQuote(id: string) {
    const next = toggleFavorite(favorites, id);
    setFavorites(next);
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }
  return (
    <WellnessContext.Provider
      value={{ entries, save, clear, storageError, ready, favorites, toggleQuote }}
    >
      {children}
    </WellnessContext.Provider>
  );
}
export function useWellness() {
  const context = useContext(WellnessContext);
  if (!context) throw new Error("WellnessProvider is required");
  return context;
}
