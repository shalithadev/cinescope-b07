"use server";

import { ObjectId } from "mongodb";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import type { AddMovieData, MoviesActionResponse } from "@/actions/types";

// Server-side function / Server action to fetch movies from the API
export async function getMovies() {
  try {
    const response = await fetch(
      `${process.env.API_BASE_URL}/v1/movies?limit=24`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        // Use ISR instead of forcing no-store to avoid making the root route dynamic.
        // Revalidate every 60 seconds (adjust as needed).
        next: { revalidate: 60 },
      },
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const { movies }: MoviesActionResponse = await response.json();

    return movies;
  } catch (error) {
    console.log("Error fetching movies:", error);
    return [];
  }
}

// Server-side function / Server action to search for movies in the database
// Based on direct MongoDB query using regex for case-insensitive search
export async function searchMovies(query: string) {
  try {
    const movies = await db
      // .collection("movies")
      .collection("movies_v2")
      .find({ title: { $regex: query, $options: "i" } }) // Case-insensitive search for titles containing the query
      .limit(50)
      .toArray();

    if (movies && movies.length > 0) {
      return {
        success: true,
        message: `Found ${movies.length} movies for query: "${query}"`,
        data: movies,
      };
    } else {
      return {
        success: false,
        message: `No movies found for query: "${query}"`,
        data: [],
      };
    }
  } catch (error) {
    console.log("Error searching movies:", error);
    return {
      success: false,
      message: "An error occurred while searching for movies.",
      data: [],
    };
  }
}

export async function addMovie(movieDoc: AddMovieData) {
  console.log("SERVER::", movieDoc);
  if (!movieDoc.title || !movieDoc.year) {
    return {
      success: false,
      message: "Title and Year are required fields.",
      data: null,
    };
  }

  try {
    const result = await db.collection("movies_v2").insertOne(movieDoc);

    if (result.acknowledged) {
      // Revalidate Movies
      revalidatePath("/dashboard/movies");

      return {
        success: true,
        message: "Movie added successfully",
      };
    } else {
      return {
        success: false,
        message: "Failed to add movie",
        data: null,
      };
    }
  } catch (error) {
    console.log("Error adding movie", error);
    return {
      success: false,
      message: "An error occurred while adding the movie.",
      data: null,
    };
  }
}

// Server-side function / Server action to update a movie in the database
// Based on direct MongoDB query using the movie's ObjectId
export async function updateMovie(id: string, movieDoc: AddMovieData) {
  // console.log("SERVER::", movieDoc);
  // Validate the movieDoc to ensure required fields are present
  if (!movieDoc.title || !movieDoc.year) {
    return {
      success: false,
      message: "Title and Year are required fields.",
      data: null,
    };
  }

  try {
    const result = await db.collection("movies_v2").updateOne(
      { _id: ObjectId.createFromHexString(id) },
      { $set: movieDoc },
      { upsert: false }, // Do not create a new document if the movie does not exist
    );

    if (result.acknowledged) {
      // Revalidate Movies
      revalidatePath("/dashboard/movies");

      return {
        success: true,
        message: "Movie updated successfully",
      };
    } else {
      return {
        success: false,
        message: "Failed to update movie",
        data: null,
      };
    }
  } catch (error) {
    console.log("Error updating movie", error);
    return {
      success: false,
      message: "An error occurred while updating the movie.",
      data: null,
    };
  }
}

// Server-side function / Server action to delete a movie from the database
// Based on direct MongoDB query using the movie's ObjectId
export async function deleteMovie(id: string) {
  try {
    const result = await db
      .collection("movies_v2")
      .deleteOne({ _id: ObjectId.createFromHexString(id) });

    if (result.acknowledged && result.deletedCount > 0) {
      // Revalidate Movies
      revalidatePath("/dashboard/movies");

      return {
        success: true,
        message: "Movie deleted successfully",
      };
    } else {
      return {
        success: false,
        message: "Failed to delete movie",
        data: null,
      };
    }
  } catch (error) {
    console.log("Error deleting movie", error);
    return {
      success: false,
      message: "An error occurred while deleting the movie.",
      data: null,
    };
  }
}

// TODO: javascript template literals and string interpolation
// TODO: explain try/catch and error handling in general
