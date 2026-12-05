/**
 * Everything editable on the site lives in this file.
 * After editing, run `npm run build`.
 *
 * Empty strings ("") mean "not provided yet". The site shows a labelled placeholder
 * or hides the control, so nothing is ever invented or broken.
 * File paths are relative to the `public/` folder, e.g. "audio/english/demo.mp3".
 */

import { article, researchAbstract } from "./writing";

export const profile = {
  fullName: "Sagita Dea Cahyani",
  name: "Sagita",
  roles: ["University Student", "Content Writer", "Public Speaker", "Voice Talent"],
  location: "Tangerang, Indonesia",
  secondLocation: "Tegal, Indonesia",
  position: "University Student",
  languages: ["Indonesian", "English"],
  portrait: "images/portrait.jpg",
  portraitAbout: "images/portrait-about.jpg",
  portraitAlt: "Sagita Dea Cahyani in a black hijab and jacket, smiling at the camera",
  hero: {
    lines: ["Words that connect.", "Voices that resonate."],
    support:
      "I'm Sagita — a communicator, writer, and voice talent passionate about transforming ideas into meaningful experiences.",
  },
  intro: [
    "Hi! I'm Sagita, a communicator and content creator specializing in article writing, public speaking, and voice-over.",
    "Fluent in both Indonesian and English, I enjoy turning ideas into clear, engaging narratives—whether through written articles, live presentations, or expressive voice recordings.",
    "Backed by strong proficiency in Microsoft Office tools, I bring structured preparation and attention to detail to every script, presentation, and audio project I work on.",
  ],
  biography:
    "A Management student at Universitas Pamulang, working across article writing, public speaking, and voice-over, in Indonesian and English. Based in Tangerang, with an additional location in Tegal.",
  philosophy: "Listen first, speak clearly, and give every message the voice it deserves.",
};

export const contact = {
  email: "deacahyanigita6@gmail.com",
  whatsappDisplay: "088215319697",
  /** Indonesian country code (62) replaces the leading 0. */
  whatsappUrl: "https://wa.me/6288215319697",
  socials: [{ label: "Instagram", handle: "@eleparano", url: "https://www.instagram.com/eleparano" }],
};

export const site = {
  title: "Sagita Dea Cahyani — Writer, Public Speaker & Voice Talent",
  description:
    "Explore the creative portfolio of Sagita Dea Cahyani, featuring article writing, public speaking, and voice-over in Indonesian and English.",
  /** Set to the live address (with trailing slash) so social previews can load the share image. */
  url: "",
};

export const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "expertise", label: "Expertise" },
  { id: "works", label: "Works" },
  { id: "contact", label: "Contact" },
];

/** Newest first. Add `detail` text such as years or study programme when known. */
export const education = [
  { school: "Universitas Pamulang", level: "University", detail: "Management, class of 2026" },
  { school: "SMA Bustanul Ulum NU Bumiayu", level: "Senior high school", detail: "Graduated 2026" },
  { school: "MTs SA Miftahul Huda", level: "Junior high school", detail: "Graduated 2023" },
  { school: "MI Miftahul Huda", level: "Elementary school", detail: "Graduated 2020" },
];

export const certificates = [
  {
    name: "Certificate of Competency, Computer Life Skills",
    issuer: "LKP AMNI Komputer Pekuncen",
    date: "February 2026",
  },
];

export const expertise = [
  {
    number: "01",
    title: "Article Writing & Scriptwriting",
    description:
      "Creating informative, engaging, and structured written content, including articles and scripts.",
    skills: ["Article Writing", "Scriptwriting", "Content Development", "Research & Editing"],
  },
  {
    number: "02",
    title: "Public Speaking",
    description:
      "Delivering ideas confidently and effectively through presentations, hosting, and audience communication.",
    skills: ["Public Speaking", "Presentation", "MC / Hosting", "Communication"],
  },
  {
    number: "03",
    title: "Voice Over",
    description:
      "Expressing stories and messages through voice, with delivery in Indonesian and English.",
    skills: ["Voice Acting", "Indonesian Voice Over", "English Voice Over"],
  },
];

export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  thumbnail: string;
  thumbnailAlt: string;
  year: string; // "" hides it
  link: string; // optional external URL
  media: { type: "audio" | "video"; src: string } | null;
  body: string[]; // optional text to read inside the project window
};

export const projects: Project[] = [
  {
    id: "article",
    title: "Menjaga Denyut Nadi Warung Tetangga",
    category: "Article Writing",
    description:
      "An opinion article in Indonesian on neighbourhood warungs and modern retail in Tegal.",
    thumbnail: "images/projects/article.jpg",
    thumbnailAlt: "First page of the article Menjaga Denyut Nadi Warung Tetangga",
    year: "2026",
    link: "",
    media: null,
    body: article,
  },
  {
    id: "research",
    title: "Diversifikasi Pendapatan Digital",
    category: "Research Writing",
    description:
      "A research paper on affiliate marketing as a way for online business owners to hedge operational risk.",
    thumbnail: "images/projects/research.jpg",
    thumbnailAlt: "First page of the paper on digital income diversification, showing its abstract",
    year: "2026",
    link: "",
    media: null,
    body: researchAbstract,
  },
  {
    id: "speaking",
    title: "Speaking at a school event",
    category: "Public Speaking",
    description: "Addressing the room with a microphone at a school event.",
    thumbnail: "images/projects/speaking.jpg",
    thumbnailAlt: "Sagita speaking into a microphone beside a table of seated guests at a school event",
    year: "",
    link: "",
    media: null,
    body: [],
  },
];

export const tools = [
  { name: "Microsoft Word", short: "Word", use: "Documents" },
  { name: "Microsoft Excel", short: "Excel", use: "Spreadsheets" },
  { name: "Microsoft PowerPoint", short: "PowerPoint", use: "Presentations" },
  { name: "Basic Audio Recording & Editing Tools", short: "Audio", use: "Recording and editing" },
];
