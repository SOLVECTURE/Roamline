import { useState } from "react";

import { useStore } from "@/features/store/StoreContext";

export function useBag() {
  const {
    state: { bag, preview },
    update,
    ready,
  } = useStore();
  const [removed, setRemoved] = useState(preview?.removedItem);
  function change(key, quantity) {
    update((current) => ({
      bag: quantity
        ? current.bag.map((item) =>
            item.key === key ? { ...item, quantity } : item,
          )
        : current.bag.filter((item) => item.key !== key),
    }));
  }
  function remove(item) {
    setRemoved(item);
    change(item.key, 0);
  }
  function undo() {
    update((current) => ({
      bag: [...current.bag.filter((item) => item.key !== removed.key), removed],
    }));
    setRemoved(null);
  }
  return { bag, ready, removed, change, remove, undo };
}
