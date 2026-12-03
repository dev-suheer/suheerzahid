export interface Certification {
  title: string;
  issuer: string;
  /** "Role" or "Skill" certification, shown as a small label. */
  type: string;
  /** What the test covered. */
  topics: string;
  /** Display date, e.g. "Oct 2026". */
  earned: string;
  credentialId: string;
  /** Public verification page. */
  url: string;
  /** Certificate image under /public. */
  image: string;
}

export const certifications: Certification[] = [
  {
    title: "Software Engineer",
    issuer: "HackerRank",
    type: "Role",
    topics: "Problem solving, SQL and REST APIs.",
    earned: "Oct 2026",
    credentialId: "9F5C8FC6A7ED",
    url: "https://www.hackerrank.com/certificates/9f5c8fc6a7ed",
    image: "/images/certificates/software-engineer.jpg",
  },
  {
    title: "Node.js",
    issuer: "HackerRank",
    type: "Skill",
    topics: "Event-driven architecture and concurrency.",
    earned: "Oct 2026",
    credentialId: "D14AA0EF26C5",
    url: "https://www.hackerrank.com/certificates/d14aa0ef26c5",
    image: "/images/certificates/nodejs-intermediate.jpg",
  },
  {
    title: "React.js",
    issuer: "HackerRank",
    type: "Skill",
    topics: "Routing, rendering, component state, event handling and form validation.",
    earned: "Oct 2026",
    credentialId: "FEEC124F84F2",
    url: "https://www.hackerrank.com/certificates/feec124f84f2",
    image: "/images/certificates/react.jpg",
  },
];
