import type { Locale } from "../site";

export type Story = {
  topic: string;
  title: string;
  summary: string;
  coverAlt: string;
  caption: string;
  sections: [string, string, string][];
  detailAlt: string;
  secondAlt?: string;
  detailCaption: string;
};
export type Versions = Record<Locale, Story>;
