"use server";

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
        cache: "no-store",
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

// TODO: javascript template literals and string interpolation
// TODO: explain try/catch and error handling in general
