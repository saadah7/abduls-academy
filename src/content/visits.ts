/**
 * Campus workshops run by NextGen, the academy's skills wing. Newest first.
 * Saad, 2026-12-19: Mumtaz is the only visit so far and more are planned.
 *
 * Mumtaz: @abdulsacademy reel of 27 Nov 2026
 * (https://www.instagram.com/abdulsacademy/reel/DgQH-r3T5ZW/). The photographs
 * are the institute's own source stills for that reel, re-encoded at 1440px.
 * The same record lives on the NextGen site (abdulbari786/nextgen,
 * src/content/visits.ts); change both together.
 */

export type CollegeVisit = {
  college: string;
  dates: string;
  workshop: string;
  summary: string;
  source: string;
  photos: readonly { src: string; alt: string }[];
};

export const collegeVisits: readonly CollegeVisit[] = [
  {
    college: "Mumtaz Degree & P.G. College",
    dates: "25 and 26 November 2026",
    workshop: "Build your first AI model",
    summary:
      "Students captured examples, trained a palm gesture recognition model with Google Teachable Machine and tried it live, in their own college lab.",
    source: "https://www.instagram.com/abdulsacademy/reel/DgQH-r3T5ZW/",
    photos: [
      { src: "/photos/visits/mumtaz-session.webp", alt: "A NextGen trainer presenting to students in the Mumtaz college lab" },
      { src: "/photos/visits/mumtaz-demo.webp", alt: "Students gathered around the demo table during the workshop" },
      { src: "/photos/visits/mumtaz-live-test.webp", alt: "The trainer demonstrating the gesture model with a phone in front of the class" },
      { src: "/photos/visits/mumtaz-palm-model.webp", alt: "The palm gesture model projected on screen while students watch" },
    ],
  },
];
