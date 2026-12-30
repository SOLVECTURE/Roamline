import Image from "next/image";
import Link from "next/link";
import { RevealGroup } from "@/components/ui/RevealGroup";
import { ArrowRight } from "lucide-react";
import s from "./story.module.css";
const notes = [
  [
    "The last stop",
    "The streetcar stops at the edge of the neighborhood. From there, the pavement tilts uphill. Two turns later, the noise drops away under the firs.",
    "/design/story.jpg",
    "Stone steps under the firs at Forest Park",
  ],
  [
    "Into the trees",
    "That stretch of Portland is where Roamline begins. A laptop and a dry layer have to fit in the same bag. A pair of shoes has to grip wet stone and sidewalk paint.",
    "/field/category2.webp",
    "A trail shoe on a mossy rock",
  ],
  [
    "What we carry",
    "A high pocket clears a pack strap. A hood turns with your head. The small decisions matter when the weather changes halfway up the hill.",
    "/field/category3.webp",
    "A rolltop on the wooded trail",
  ],
];
export function OurStory() {
  return (
    <main>
      <div className={s.intro}>
        <small>FIELD NOTES / PORTLAND, OREGON</small>
        <h1>
          The long way
          <br />
          through town
        </h1>
      </div>
      <div className={s.journal}>
        {notes.map(([heading, body, src, alt], i) => (
          <RevealGroup as="section" key={heading}>
            <div className={s.photo} data-curtain="">
              <Image
                src={src}
                width={620}
                height={620}
                sizes="(max-width:760px) 100vw, 50vw"
                alt={alt}
              />
            </div>
            <div className={s.text}>
              <h2>{heading}</h2>
              <p>{body}</p>
              {i === 2 && (
                <Link className="button" href="/shop">
                  Shop the collection <ArrowRight />
                </Link>
              )}
            </div>
          </RevealGroup>
        ))}
      </div>
    </main>
  );
}
