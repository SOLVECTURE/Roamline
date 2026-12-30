import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { Plus, Maximize2, X, ChevronLeft, ChevronRight } from "lucide-react";
import { enterProduct } from "./transition";
const points = [
  [
    50,
    19,
    "Adjustable hood",
    "Pull the toggles for a closer fit in a headwind.",
  ],
  [68, 57, "Sealed pockets", "Raised openings stay clear of a hip belt."],
  [18, 82, "Adjustable cuffs", "Tighten over a glove to keep rain out."],
  [50, 41, "Front zip", "A full-length zip lets heat out on climbs."],
  [34, 42, "Three-layer shell", "A woven face protects the inner membrane."],
];
export function ProductGallery({ product: p, view }) {
  const photos = p.photos;
  const [index, set] = useState(
      view === "on-body" ? 1 : view === "detail" ? photos.length - 1 : 0,
    ),
    [point, focus] = useState(null);
  const [explore, show] = useState(false);
  const modal = useRef(null),
    stage = useRef(null),
    start = useRef(0);
  useLayoutEffect(() => enterProduct(stage.current, p.id), [p.id]);
  function select(i) {
    focus(null);
    set((i + photos.length) % photos.length);
  }
  const arrows = (
    <>
      <button
        className="icon prev"
        aria-label="Previous photo"
        onClick={() => select(index - 1)}
      >
        <ChevronLeft />
      </button>
      <button
        className="icon next"
        aria-label="Next photo"
        onClick={() => select(index + 1)}
      >
        <ChevronRight />
      </button>
    </>
  );
  return (
    <div className="gallery">
      <div
        ref={stage}
        className="stage"
        onPointerDown={(e) => {
          start.current = e.clientX;
          if (e.target.tagName === "IMG")
            e.currentTarget.setPointerCapture?.(e.pointerId);
        }}
        onPointerUp={(e) => {
          const delta = e.clientX - start.current;
          if (Math.abs(delta) > 48) select(index + (delta < 0 ? 1 : -1));
        }}
      >
        <div className="crop">
          <Image
            draggable={false}
            key={index}
            src={photos[index]}
            width={800}
            height={800}
            sizes="(max-width:760px) 94vw, 48vw"
            alt={p.name + " in " + p.color + " view " + (index + 1)}
            style={
              point
                ? {
                    transformOrigin: point[0] + "% " + point[1] + "%",
                    transform: "scale(1.85)",
                  }
                : {}
            }
          />
        </div>
        {index === 0 &&
          p.id === "ridgeline-shell" &&
          !point &&
          explore &&
          points.map((pt) => (
            <button
              key={pt[2]}
              className="pin icon"
              aria-label={pt[2]}
              style={{ left: pt[0] + "%", top: pt[1] + "%" }}
              onClick={() => focus(pt)}
            >
              <Plus />
            </button>
          ))}
        {point ? (
          <button className="annotation" onClick={() => focus(null)}>
            <X />
            <strong>{point[2]}</strong>
            {point[3]}
          </button>
        ) : (
          arrows
        )}
        <button
          className="icon expand"
          aria-label="Enlarge image"
          onClick={() => modal.current.showModal()}
        >
          <Maximize2 />
        </button>
      </div>
      <div className="thumbs">
        {photos.map((src, i) => (
          <button
            key={src}
            aria-pressed={i === index}
            aria-label={"Show photo " + (i + 1)}
            onClick={() => select(i)}
          >
            <Image width={92} height={92} src={src} alt="" />
          </button>
        ))}
        {p.id === "ridgeline-shell" && (
          <button
            className="explore"
            aria-pressed={explore}
            onClick={() => {
              select(0);
              show(!explore);
            }}
          >
            {explore ? "Hide details" : "Explore details"}
          </button>
        )}
      </div>
      <dialog
        aria-label="Gallery"
        ref={modal}
        className="zoom"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") select(index + 1);
          if (e.key === "ArrowLeft") select(index - 1);
        }}
      >
        <Image
          src={photos[index]}
          alt={p.name}
          width={1100}
          height={1100}
          onClick={(e) => e.currentTarget.classList.toggle("magnified")}
        />
        {arrows}
        <button
          aria-label="Close gallery"
          className="icon expand"
          onClick={() => modal.current.close()}
        >
          <X />
        </button>
      </dialog>
    </div>
  );
}
