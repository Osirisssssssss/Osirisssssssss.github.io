export type Publication = {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  link?: string;
};

export const publications: Publication[] = [
  {
    id: "1",
    title: "Space as I saw it",
    authors: "Yugansh Kanoje",
    venue: "Amazon (Book)",
    year: 2024,
    link: "https://www.amazon.in/Space-saw-weird-space-conspiracy-ebook/dp/B08762CTZW", // Add Amazon link when available
  },
];
