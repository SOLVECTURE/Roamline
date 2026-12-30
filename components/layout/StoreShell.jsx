"use client";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState, createContext, useContext } from "react";
import StoreProvider from "@/features/store/StoreProvider";
import { Header } from "./Header";
import { Footer } from "./Footer";
import dynamic from "next/dynamic";
const Overlay = dynamic(() => import("./Overlay").then((m) => m.Overlay));
import { MotionConfig } from "motion/react";
const Panels = createContext(null);
export const usePanels = () => useContext(Panels);
export default function StoreShell({ children }) {
  const path = usePathname(),
    params = useSearchParams(),
    frame = params.get("frame");
  const [loaded, load] = useState(false);
  const [panel, set] = useState(null),
    [theme, mode] = useState("light");
  useEffect(() => {
    set(null);
  }, [path, params]);
  useEffect(() => {
    const t =
      params.get("theme") || document.documentElement.dataset.mode || "light";
    mode(t);
  }, [params]);
  function flip() {
    const t = theme === "dark" ? "light" : "dark";
    mode(t);
    document.documentElement.dataset.mode = t;
    try {
      localStorage.setItem("roam-theme", t);
    } catch {}
  }
  if (path.startsWith("/design")) return children;
  const checkout = path.startsWith("/checkout");
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider key={frame || "store"} frame={frame}>
        <Panels.Provider
          value={{
            open: (name, product) => {
              load(true);
              set({ name, product });
            },
            close: () => set(null),
            flip,
            theme,
          }}
        >
          <div className={params.has("theme") ? theme : "store"}>
            <a className="skip" href="#content">
              Skip to content
            </a>
            <Header checkout={checkout} />
            <div id="content" tabIndex={-1}>
              {children}
            </div>
            <Footer />
            {loaded && <Overlay panel={panel} />}
          </div>
        </Panels.Provider>
      </StoreProvider>
    </MotionConfig>
  );
}
