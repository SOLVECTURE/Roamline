"use client";
import { createContext, useContext } from "react";
export const StoreContext = createContext(null);
export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error("Store provider is missing.");
  return store;
}
