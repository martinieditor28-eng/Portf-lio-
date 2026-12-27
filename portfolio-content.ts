// All the portfolio's text and links live here, so they are easy to swap.

export const profile = {
  name: "Chris Martins",
  role: "I edit videos that help businesses grab attention",
  email: "criseditor43@gmail.com",
  xUrl: "https://x.com/Crisoeditor",
  xHandle: "@Crisoeditor",
  discordUrl: "https://discord.com/users/1487437681746251878",
};

export const sections = [
  { id: "videos", label: "Videos" },
  { id: "shorts", label: "Shorts" },
  { id: "clients", label: "Clients" },
  { id: "contact", label: "Contact" },
] as const;

/** YouTube IDs, in display order. */
export const videoIds = ["NGken2kSQcM", "CxBdeiRRN1w", "9qpa-89tZ-E", "e8wxuXQNIq0"];

export const shortIds = ["B1ZnBh_QAUw", "F3J2C_6oRs4", "Pdwpp2qwHVY"];

/** Shown under every video and short. */
export const videoCaption = "Editing: cuts, captions and sound";

// Sample testimonials: replace with real client feedback before publishing.
export const testimonials = [
  {
    quote:
      "Delivered our video two days before the deadline. Everything in the brief was there, and we only asked for one small change.",
    name: "Sarah Mitchell",
    role: "Marketing Manager, Northbeam Studio",
  },
  {
    quote:
      "We asked for five Reels with captions and our logo at the end. All five arrived on time, exactly as requested.",
    name: "Daniel Reyes",
    role: "Founder, Fieldnote Coffee",
  },
  {
    quote:
      "He followed our references, met every requirement and sent the final files ready to post.",
    name: "Amara Okafor",
    role: "Content Lead, Lumen Fitness",
  },
];
