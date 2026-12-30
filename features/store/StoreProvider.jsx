"use client";
import { products, variant } from "@/lib/products";

import { useEffect, useRef, useState } from "react";
import { StoreContext } from "./StoreContext";
import { initialState, frameState } from "./frameState";

export default function StoreProvider({ frame, children }) {
  const [state, setState] = useState(() =>
    frame ? frameState(frame) : initialState,
  );
  const [ready, setReady] = useState(Boolean(frame));
  const latest = useRef(state);
  useEffect(() => {
    if (frame) return;
    try {
      const stored = JSON.parse(localStorage.getItem("roamline-store") || "{}");
      const restored = { ...initialState, ...stored, preview: undefined };
      for (const key of ["saved", "recent", "compare"])
        restored[key] = Array.isArray(stored[key])
          ? stored[key].filter((id) => products.some((p) => p.id === id))
          : [];
      restored.bag = (Array.isArray(stored.bag) ? stored.bag : []).flatMap(
        (item) => {
          const p = products.find((p) => p.id === item.id);
          if (
            !p ||
            !p.sizes.includes(item.size) ||
            !Number.isInteger(item.quantity) ||
            item.quantity < 1
          )
            return [];
          const v = variant(p, item.color);
          return [
            {
              ...v,
              size: item.size,
              quantity: item.quantity,
              key: v.id + "-" + v.color + "-" + item.size,
            },
          ];
        },
      );
      latest.current = restored;
      setState(restored);
    } catch {}
    setReady(true);
  }, [frame]);
  function update(patch) {
    const current = latest.current;
    const next = {
      ...current,
      ...(typeof patch === "function" ? patch(current) : patch),
    };
    latest.current = next;
    try {
      if (!frame) localStorage.setItem("roamline-store", JSON.stringify(next));
    } catch {}
    setState(next);
  }
  function toggle(id) {
    update(({ saved }) => ({
      saved: saved.includes(id)
        ? saved.filter((item) => item !== id)
        : [...saved, id],
    }));
  }
  return (
    <StoreContext.Provider value={{ state, update, ready, toggle, frame }}>
      {children}
    </StoreContext.Provider>
  );
}
