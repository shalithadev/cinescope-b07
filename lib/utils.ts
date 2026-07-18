import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface Person {
  name: string;
  imageId: string;
}

// TypeScript Converted Example
export function getImageUrl(person: Person, size = "s") {
  return (
    "https://react.dev/images/docs/scientists/" + person.imageId + size + ".jpg"
  );
}

export function getAllYears(): string[] {
  return Array.from({ length: 100 }, (_, idx) =>
    (new Date().getFullYear() - idx).toString(),
  );
}

export function getAllGenres(): string[] {
  return [
    "Action",
    "Adventure",
    "Animation",
    "Biography",
    "Comedy",
    "Crime",
    "Documentary",
    "Drama",
    "Family",
    "Fantasy",
    "Film-Noir",
    "History",
    "Horror",
    "Music",
    "Musical",
    "Mystery",
    "Romance",
    "Sci-Fi",
    "Sport",
    "Thriller",
    "War",
    "Western",
  ];
}

export function getAllStatuses(): string[] {
  return ["Published", "Draft", "Archived"];
}
