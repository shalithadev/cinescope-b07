import { Suspense } from "react";
import AddMovieDialog from "@/components/dashboard/add-movie-dialog";
import MovieData, { MovieDataSkeleton } from "./movie-data";
import MovieSelectors from "./movie-selectors";

export const maxDuration = 180;

interface DashboardMoviesPageProps {
  searchParams: Promise<{
    q?: string;
  }>;
}

export const dynamic = "auto";

export default async function DashboardMoviesPage({
  searchParams,
}: DashboardMoviesPageProps) {
  const params = await searchParams;
  // console.log("DashboardMoviesPage searchParams:", params);
  const query = params.q || "";

  return (
    <div className="space-y-4 flex-1 p-4 md:p-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">
            Movies Management
          </h2>
          <p className="text-muted-foreground">
            Manage your movie collection and keep track of your favorite films.
          </p>
        </div>

        <AddMovieDialog />
      </div>

      {/* Movie Selectors */}
      <MovieSelectors query={query} />

      {/* Movies Table */}
      <Suspense fallback={<MovieDataSkeleton />}>
        <MovieData query={query} />
      </Suspense>
    </div>
  );
}
