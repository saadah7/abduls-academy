import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { nextgen } from "@/content/nextgen";
import { whatsappLink } from "@/content/site";
import { collegeVisits } from "@/content/visits";
import { asset } from "@/lib/asset";

const INVITE = whatsappLink(
  `Hello, I'd like to invite ${nextgen.name} to run an AI workshop at our college. Please share the details.`,
);

/**
 * NextGen's campus workshops, inside the NextGen section: one white panel per
 * visit, copy beside a two-by-two of photographs, then a line that invites
 * the next college and points to NextGen's own site for the full course list.
 */
export function CollegeVisits() {
  return (
    <div className="visits" id="college-visits">
      {collegeVisits.map((visit) => (
        <Reveal className="visit" key={visit.college}>
          <div className="visit-copy">
            <p className="eyebrow">College visits</p>
            <h3>{visit.college}</h3>
            <p className="visit-meta">
              {visit.workshop}, {visit.dates}
            </p>
            <p>{visit.summary}</p>
            <div className="ctas">
              <a className="btn btn--primary" href={INVITE}>
                Invite NextGen to your college
              </a>
              <a className="link" href={visit.source} target="_blank" rel="noopener noreferrer">
                Watch the workshop reel
              </a>
            </div>
          </div>
          <div className="visit-photos">
            {visit.photos.map((photo) => (
              <figure className="shot" key={photo.src}>
                <Image
                  src={asset(photo.src)}
                  alt={photo.alt}
                  width={1440}
                  height={1080}
                  sizes="(max-width: 899px) 50vw, 300px"
                />
              </figure>
            ))}
          </div>
        </Reveal>
      ))}

      <Reveal>
        <p className="note note--center">
          More college visits are being planned. Every NextGen course, with its
          original poster, is on{" "}
          <a className="link" href={nextgen.site.href} target="_blank" rel="noopener noreferrer">
            {nextgen.site.display}
          </a>
          .
        </p>
      </Reveal>
    </div>
  );
}
