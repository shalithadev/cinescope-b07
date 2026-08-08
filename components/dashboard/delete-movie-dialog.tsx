import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import type { Movie } from "@/app/dashboard/movies/types";

interface DeleteMovieDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirmDelete: (movieId: string) => void; // Callback function to handle the delete action
  isLoading?: boolean; // Optional prop to indicate loading state
  movie?: Movie | null;
}

// Dumb component that is used to open the Delete Movie Confirmation Dialog.
// It is used in the MovieCard component when the user clicks on the "Delete" button.
// The actual deletion logic is handled by the parent component through the onConfirmDelete callback.
export default function DeleteMovieDialog({
  open,
  onOpenChange,
  onConfirmDelete,
  isLoading,
  movie,
}: DeleteMovieDialogProps) {
  if (!movie) {
    return null; // If no movie is provided, don't render the dialog
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-150 w-full p-6">
        <DialogHeader>
          <DialogTitle>Confirm Deletion</DialogTitle>
          <DialogDescription className="text-sm text-gray-500 my-5 text-balance">
            Are you sure you want to delete this movie?{" "}
            <strong>{`${movie?.title} (${movie?.year})`}</strong>
            <br />
            <span className="text-orange-400 text-xs mt-10">
              Note: This action cannot be undone.
            </span>
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="bg-white border-none pt-0">
          <DialogClose asChild>
            <Button
              variant="outline"
              size="lg"
              className="min-w-25"
              disabled={isLoading}
            >
              Cancel
            </Button>
          </DialogClose>
          <Button
            variant="destructive"
            size="lg"
            className="min-w-25"
            onClick={() => {
              if (movie?.id) {
                onConfirmDelete(movie.id);
              }
            }}
            disabled={isLoading}
          >
            {isLoading ? "Deleting..." : "Delete"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
