interface MovieDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// This is a dynamic route page that is used to display the details of a movie based on the slug parameter in the URL.
export default async function MovieDetailPage({
  params,
}: MovieDetailPageProps) {
  const { slug } = await params;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <div>Movie Detail - {slug}</div>
    </div>
  );
}
