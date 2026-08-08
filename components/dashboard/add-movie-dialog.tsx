"use client";

import { useState } from "react";
import { PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import AddMovieForm from "./add-movie-form";

// This is a smart component that is used to open the Add Movie Form in a dialog.
// It is used in the MovieSelectors component when the user clicks on the "Add Movie" button.
// The AddMovieForm component is the child component of this dialog and is responsible for rendering the form to add a new movie.
export default function AddMovieDialog() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size="lg" className="rounded-md has-[>svg]:px-3">
          <PlusIcon className="mr-2 h-4 w-4" />
          Add Movie
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-150 w-full p-6">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">
            Add New Movie
          </DialogTitle>
          <DialogDescription>
            Fill in the details below to add a new movie to your catalog.
          </DialogDescription>
        </DialogHeader>

        {/* Add Movie Form is the child component of add movie dialog */}
        <AddMovieForm showDialog={setIsOpen} />
      </DialogContent>
    </Dialog>
  );
}
