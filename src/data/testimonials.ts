export interface Testimonial {
  quote: string;
  name: string;
  /** e.g. "Founder" or "Product Manager" */
  role: string;
  company: string;
  /** Optional: which project this was for, shown as a small tag. */
  project?: string;
  /**
   * Marks dummy content. Placeholder entries are shown in `npm run dev` only
   * and are never rendered in a production build, so fake reviews can't go
   * live by accident. Remove this flag when you paste in a real testimonial.
   */
  placeholder?: boolean;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Placeholder. Ask the client what problem they hired you for, what it was like working together, and what changed after launch. Two or three sentences in their own words works best.",
    name: "Client Name",
    role: "Founder",
    company: "Company",
    project: "Olivepod",
    placeholder: true,
  },
  {
    quote:
      "Placeholder. A good testimonial mentions something specific: a deadline you hit, a hard feature you delivered, or how you communicated during the project.",
    name: "Client Name",
    role: "Product Manager",
    company: "Company",
    project: "NailaArts",
    placeholder: true,
  },
  {
    quote:
      "Placeholder. Quotes from a past manager or teammate work here too, as long as the person is happy to be named with their role and company.",
    name: "Client Name",
    role: "Engineering Lead",
    company: "Company",
    placeholder: true,
  },
];
