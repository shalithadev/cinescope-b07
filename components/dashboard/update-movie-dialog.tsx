"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import UpdateMovieForm from "./update-movie-form";
import type { Movie } from "@/app/dashboard/movies/types";

interface UpdateMovieDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  movie?: Movie | null; // Assuming movie is a MongoDB document with an _id field
}

// This is dumb component that is used to open the Update Movie Form in a dialog.
// It is used in the MovieCard component when the user clicks on the "Edit" button.
// The UpdateMovieForm component is the child component of this dialog and is responsible for rendering the form to update the movie details.
export default function UpdateMovieDialog({
  movie,
  open,
  onOpenChange,
}: UpdateMovieDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-150 w-full p-6">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">
            Update Movie
          </DialogTitle>
          <DialogDescription>
            Update the details below to modify the movie in your catalog.
          </DialogDescription>
        </DialogHeader>

        {/* Update Movie Form is the child component of Update Movie Dialog */}
        <UpdateMovieForm showDialog={onOpenChange} movie={movie} />
      </DialogContent>
    </Dialog>
  );
}
