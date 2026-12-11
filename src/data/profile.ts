import type { RawProfile, RawEducation } from "./schema";

export const rawProfile: RawProfile = {
  fullName: "Ahmad Hossamo",
  handle: "ahmad.hossamo",
  headline: "Co-Founder & Technical Leader",
  location: "Tartus, Tartus Governorate, Syria",
  summaryProse:
    "I'm a Frontend-Focused Full-Stack Developer with around four years of experience building web applications, currently transitioning into Product Design. My experience in software development has given me a strong understanding of how digital products are built. Over time, my interest has expanded beyond implementation toward understanding why products and features are built in the first place. At Highfive, I contributed across product discussions, feature analysis, experience design, and frontend development. This involved clarifying requirements and scope, exploring user flows and alternative solutions, designing interaction concepts and prototypes, and considering user needs alongside technical constraints. I'm particularly interested in the space between problem understanding, product decisions, and interaction design, where technical feasibility meets meaningful user experiences. I'm continuously developing my knowledge of Product Design, UX principles, and user-centered problem solving, while building on the technical perspective I bring from software engineering.",
  email: "ahmadhossamo789@gmail.com",
  github: {
    url: "https://github.com/ahmadhossamo",
    state: "available",
  },
  linkedin: {
    url: "https://www.linkedin.com/in/ahmad-mustafa-houssamo",
    state: "available",
  },
};

export const rawEducation: RawEducation = {
  degree: "Bachelor in ICTE (IT)",
  institution: "Tartus University",
  graduationYear: "2025",
};
