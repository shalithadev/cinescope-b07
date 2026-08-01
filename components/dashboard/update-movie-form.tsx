"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { getAllYears, getAllGenres, getAllStatuses } from "@/lib/utils";
import { updateMovie } from "@/actions/movies";
import type { AddMovieData } from "@/actions/types";
import type { Movie } from "@/app/dashboard/movies/types";

interface UpdateMovieFormProps {
  showDialog: (value: boolean) => void;
  movie?: Movie | null; // Assuming movie is a MongoDB document with an _id field
}

export default function UpdateMovieForm({
  movie,
  showDialog,
}: UpdateMovieFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formState, setFormState] = useState({
    title: movie?.title || "",
    year: movie?.year || "",
    director: movie?.directors?.[0] || "",
    genre: movie?.genres?.[0] || "",
    rating: movie?.imdb?.rating || "",
    runtime: movie?.runtime || "",
    overview: movie?.plot || "",
    poster: movie?.poster || "",
    backdrop: movie?.backdrop || "",
    status: movie?.status || "",
  });
  const [error, setError] = useState<string | null>(null);
  const YEARS = getAllYears(); // Generate an array of years from the current year down to 100 years ago
  const GENRES = getAllGenres(); // Generate an array of predefined movie genres
  const STATUSES = getAllStatuses(); // Generate an array from predefined statuses list

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const movieDocument: AddMovieData = {
      title: formData.get("title") ?? "",
      year: Number(formData.get("year")) ?? "",
      directors: [formData.get("director") ?? ""],
      genres: [formData.get("genre") ?? ""],
      imdb: {
        rating: Number(formData.get("rating")),
      },
      rated: "G",
      runtime: Number(formData.get("runtime") ?? ""),
      plot: formData.get("overview") ?? "",
      poster: formData.get("poster") ?? "",
      backdrop: formData.get("backdrop") ?? "",
      status: formData.get("status")?.toString().toLocaleLowerCase() ?? "",
      lastUpdated: new Date().toISOString(),
    };

    console.log("Submitting movie:", movie);

    setIsSubmitting(true);

    try {
      if (!movie || !movie.id) {
        setError("Invalid movie data. Cannot update the movie.");
        return;
      }

      const response = await updateMovie(movie.id, movieDocument);
      // console.log("CLIENT::", response);

      if (response.success) {
        showDialog(false);
      } else {
        console.error("Failed to update movie:", response.message);
        setError(response.message || "Failed to update the movie.");
      }
    } catch (error) {
      console.log("Error updating movie", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="title">
            Title<span className="text-red-500">*</span>
          </Label>
          <Input
            id="title"
            name="title"
            type="text"
            placeholder="Enter Movie Title"
            className="h-9"
            value={formState.title}
            onChange={handleChange}
            // required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="year">
            Year<span className="text-red-500">*</span>
          </Label>
          <Select
            name="year"
            required
            value={formState.year.toString()}
            onValueChange={(value) =>
              setFormState((prev) => ({ ...prev, year: value }))
            }
          >
            <SelectTrigger
              className="w-full data-[size=default]:h-9 mb-0"
              size="default"
            >
              <SelectValue placeholder="Please Select a Year" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {YEARS.map((year, idx) => (
                  <SelectItem key={`year-${idx}`} value={year} className="h-9">
                    {year}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="director">
            Director<span className="text-red-500">*</span>
          </Label>
          <Input
            id="director"
            name="director"
            type="text"
            placeholder="Enter Director Name"
            className="h-9"
            value={formState.director}
            onChange={handleChange}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="genre">
            Genre<span className="text-red-500">*</span>
          </Label>
          <Select
            name="genre"
            value={formState.genre}
            onValueChange={(value) =>
              setFormState((prev) => ({ ...prev, genre: value }))
            }
          >
            <SelectTrigger
              className="w-full data-[size=default]:h-9 mb-0"
              size="default"
            >
              <SelectValue placeholder="Please Select a Genre" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {GENRES.map((genre, idx) => (
                  <SelectItem
                    key={`genre-${idx}`}
                    value={genre}
                    className="h-9"
                  >
                    {genre}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="rating">
            Rating<span className="text-red-500">*</span>
          </Label>
          <Input
            id="rating"
            name="rating"
            type="number"
            step="0.1"
            min="0"
            max="10"
            placeholder="IMDb Rating (e.g., 7.5)"
            className="h-9"
            value={formState.rating}
            onChange={handleChange}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="runtime">
            Runtime (minutes)<span className="text-red-500">*</span>
          </Label>
          <Input
            id="runtime"
            name="runtime"
            type="number"
            step="1"
            min="0"
            max="1000"
            placeholder="Runtime in minutes (e.g., 120)"
            className="h-9"
            value={formState.runtime}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="overview">Overview</Label>
        <Textarea
          id="overview"
          name="overview"
          placeholder="Enter Movie Overview"
          className="h-25 w-full resize-none"
          value={formState.overview}
          onChange={handleChange}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="poster">
            Poster URL<span className="text-red-500">*</span>
          </Label>
          <Input
            id="poster"
            name="poster"
            type="text"
            placeholder="URL to movie poster image"
            className="h-9"
            value={formState.poster}
            onChange={handleChange}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="backdrop">
            Backdrop URL<span className="text-red-500">*</span>
          </Label>
          <Input
            id="backdrop"
            name="backdrop"
            type="text"
            placeholder="URL to movie backdrop image"
            className="h-9"
            value={formState.backdrop}
            onChange={handleChange}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <Select
            name="status"
            value={formState.status}
            onValueChange={(value) =>
              setFormState((prev) => ({ ...prev, status: value }))
            }
          >
            <SelectTrigger
              className="w-full data-[size=default]:h-9 mb-0"
              size="default"
            >
              <SelectValue placeholder="Please Select the Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {STATUSES.map((status, idx) => (
                  <SelectItem
                    key={`status-${idx}`}
                    value={status.toLowerCase()}
                    className="h-9"
                  >
                    {status}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>{error && <p className="text-red-500 text-xs">{error}</p>}</div>

      {/* Action Buttons needs to be inside the form */}
      <DialogFooter className="bg-white">
        <Button
          type="reset"
          variant="outline"
          size="lg"
          className="min-w-25.5"
          disabled={isSubmitting}
          onClick={() => showDialog(false)}
        >
          Cancel
        </Button>

        <Button
          type="submit"
          size="lg"
          className="min-w-25.5"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Saving..." : "Save Changes"}
        </Button>
      </DialogFooter>
    </form>
  );
}
