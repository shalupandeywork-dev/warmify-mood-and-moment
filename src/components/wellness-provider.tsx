import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { decodeEntries, STORAGE_KEY, type Entry } from "@/lib/wellness";
type WellnessState = {
  entries: Entry[];
  save: (entry: Entry) => void;
  clear: () => void;
  storageError: boolean;
  ready: boolean;
};
const WellnessContext = createContext<WellnessState | null>(null);
export function WellnessProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    try {
      setEntries(decodeEntries(localStorage.getItem(STORAGE_KEY)));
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
      setEntries([]);
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }
  return (
    <WellnessContext.Provider value={{ entries, save, clear, storageError, ready }}>
      {children}
    </WellnessContext.Provider>
  );
}
export function useWellness() {
  const context = useContext(WellnessContext);
  if (!context) throw new Error("WellnessProvider is required");
  return context;
}
