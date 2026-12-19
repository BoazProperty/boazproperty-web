export type Slug = 'buy' | 'sell' | 'rent' | 'services' | 'about' | 'contact';
export const SLUGS: Slug[] = ['buy', 'sell', 'rent', 'services', 'about', 'contact'];

export interface Section {
  h2: string;
  items: string[];
  id?: string; // optional anchor
  ordered?: boolean; // numbered steps
}
export interface PageText {
  title: string; // <title>, 10-75 chars
  description: string; // meta description, 50-175 chars
  h1: string;
  lead: string;
  sections: Section[];
  note?: string; // status / disclaimer box
}
export type PageSet = Record<Slug, PageText>;
