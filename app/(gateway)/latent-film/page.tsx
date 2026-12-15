import { FilmPage, filmMetadata } from "@/components/film-page";

export const metadata = filmMetadata("en");

export default function LatentFilm() {
  return <FilmPage locale="en" />;
}
