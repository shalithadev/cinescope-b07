import { Skeleton } from "@/components/ui/skeleton";
import { searchMovies } from "@/actions/movies";
import MovieTable from "./movie-table";

interface MovieDataProps {
  query: string;
}

// This is a parent component that will fetch movie data and pass it to the MovieTable component for rendering
// Server-side component that fetches movie data and renders the MovieTable component
export default async function MovieData({ query = "" }: MovieDataProps) {
  await new Promise((resolve) => {
    setTimeout(() => resolve(true), 3000);
  });
  // Destructuring the response from the searchMovies function to get data and success status
  const { data, success } = await searchMovies(query);

  if (!success) {
    // throw new Error("No movies found in the database.");
    return (
      <div className="flex items-center justify-center h-full">
        <div>No movies found in the database. ☹️</div>
      </div>
    );
  }

  const refinedMovies = data.map((movie) => ({
    id: movie._id.toString(),
    title: movie.title,
    year: movie.year,
    plot: movie.plot,
    rated: movie.rated,
    runtime: movie.runtime,
    genres: movie.genres,
    status: movie.status,
    poster: movie.poster,
    backdrop: movie.backdrop,
    directors: movie.directors,
    imdb: movie.imdb,
  }));

  // To test the error handling, you can uncomment the following line to simulate an error scenario
  // throw new Error("No movies found in the database.");

  console.log("Fetched movie data:", refinedMovies);
  return <MovieTable movies={refinedMovies} />;
}

export function MovieDataSkeleton() {
  return <Skeleton className="rounded-md w-full h-96" />;
}
