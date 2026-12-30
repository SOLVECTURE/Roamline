import Link from "next/link";
import Image from "next/image";
import { RevealGroup } from "@/components/ui/RevealGroup";
import { ArrowRight } from "lucide-react";
export function StoryTeaser() {
  return (
    <RevealGroup as="section" className="story">
      <div className="story-photo" data-curtain="">
        <Image
          width={504}
          height={528}
          src="/design/story.jpg"
          alt="Stone steps disappear into the mist in Forest Park"
        />
      </div>
      <div>
        <small>FIELD NOTES / OREGON</small>
        <h2>
          The long way
          <br />
          through town
        </h2>
        <p>
          A quiet climb through Forest Park, just beyond the last stop on the
          west side.
        </p>
        <Link className="more" href="/story">
          Read the story <ArrowRight />
        </Link>
      </div>
    </RevealGroup>
  );
}
