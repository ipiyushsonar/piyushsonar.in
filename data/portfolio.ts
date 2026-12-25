import type { StaticImageData } from "next/image";
import wikitriviaImg from "../public/projects/wikitrivia.webp";
import p2pChatImg from "../public/projects/p2p-chat.webp";
import detoxedNewsImg from "../public/projects/detoxed-news.webp";

export interface ProjectLinkItem {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  image: StaticImageData;
  imageAlt: string;
  tags: string[];
  links: ProjectLinkItem[];
}

export interface SocialLinkItem {
  label: string;
  url: string;
  rel?: string;
}

export const SITE = {
  url: "https://piyushsonar.in",
  name: "Piyush A. Sonar",
  role: "Software Engineer",
  location: "Pune, India",
  tagline: "Software engineer and open source enthusiast.",
  description:
    "Personal portfolio of Piyush A. Sonar — software engineer and open source enthusiast based in Pune, India.",
  about:
    "Hi, I'm Piyush — software engineer and open source enthusiast. When I'm not coding, you'll find me playing tennis or reading too many types of books.",
  cf2faVerify: "ze0mfdgwgqeyjprg",
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "wikitrivia",
    title: "Wikitrivia",
    description: "Wikidata as a trivia card game.",
    image: wikitriviaImg,
    imageAlt:
      "Screenshot of Wikitrivia showing historical event cards arranged on a timeline.",
    tags: ["TypeScript", "React", "Wikidata"],
    links: [
      { label: "Website", url: "https://wikitrivia.tomjwatson.com/" },
      { label: "Source", url: "https://github.com/ipiyushsonar/wikitrivia" },
    ],
  },
  {
    id: "p2p-chat",
    title: "p2p.chat",
    description: "P2P video conferencing powered by WebRTC.",
    image: p2pChatImg,
    imageAlt:
      "Screenshot of p2p.chat landing screen for peer-to-peer WebRTC video conferencing.",
    tags: ["WebRTC", "TypeScript", "P2P"],
    links: [
      { label: "Website", url: "https://p2p.chat" },
      { label: "Source", url: "https://github.com/ipiyushsonar/p2p.chat" },
    ],
  },
  {
    id: "detoxed-news",
    title: "detoxed.news",
    description: "The important news, without the toxicity.",
    image: detoxedNewsImg,
    imageAlt:
      "Screenshot of detoxed.news showing a calm, minimal news feed interface.",
    tags: ["Web", "Open Source", "News"],
    links: [
      { label: "Website", url: "https://detoxed.news" },
      { label: "Source", url: "https://github.com/ipiyushsonar/detoxed.news" },
    ],
  },
];

export const SOCIAL_LINKS: SocialLinkItem[] = [
  { label: "GitHub", url: "https://github.com/ipiyushsonar" },
  { label: "X", url: "https://x.com/ipiyushsonar" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/ipiyushsonar/" },
  {
    label: "Mastodon",
    url: "https://fosstodon.org/@ipiyushsonar",
    rel: "me",
  },
];
