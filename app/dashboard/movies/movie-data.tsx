import MovieTable from "./movie-table";

// This is still a server component
export default async function MovieData() {
  // TODO: Fetch movie data from the database or an API
  return <MovieTable />;
}
