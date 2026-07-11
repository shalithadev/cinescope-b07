"use client";

export default function Error() {
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <h1 className="text-2xl font-bold text-red-500">Error</h1>
      <p className="text-muted-foreground">
        An error occurred while fetching movie data. Please try again later.
      </p>
    </div>
  );
}
