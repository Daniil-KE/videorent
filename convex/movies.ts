import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

// Get all movies with optional genre filter
export const getMovies = query({
  args: { 
    genre: v.optional(v.string()),
    search: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    if (args.search) {
      return await ctx.db
        .query("movies")
        .withSearchIndex("search_movies", (q) => 
          args.genre 
            ? q.search("title", args.search!).eq("genre", args.genre)
            : q.search("title", args.search!)
        )
        .collect();
    }
    
    if (args.genre) {
      return await ctx.db
        .query("movies")
        .withIndex("by_genre", (q) => q.eq("genre", args.genre!))
        .collect();
    }
    
    return await ctx.db.query("movies").collect();
  },
});

// Get single movie by ID
export const getMovie = query({
  args: { movieId: v.id("movies") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.movieId);
  },
});

// Get all unique genres
export const getGenres = query({
  args: {},
  handler: async (ctx) => {
    const movies = await ctx.db.query("movies").collect();
    const genres = [...new Set(movies.map(movie => movie.genre))];
    return genres.sort();
  },
});

// Add new movie (moderator/admin only)
export const addMovie = mutation({
  args: {
    title: v.string(),
    description: v.string(),
    genre: v.string(),
    year: v.number(),
    duration: v.number(),
    rating: v.number(),
    posterUrl: v.string(),
    trailerUrl: v.optional(v.string()),
    price: v.number(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const userProfile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();

    if (!userProfile || (userProfile.role !== "moderator" && userProfile.role !== "admin")) {
      throw new Error("Insufficient permissions");
    }

    return await ctx.db.insert("movies", {
      ...args,
      available: true,
      createdBy: userId,
    });
  },
});

// Update movie (moderator/admin only)
export const updateMovie = mutation({
  args: {
    movieId: v.id("movies"),
    title: v.string(),
    description: v.string(),
    genre: v.string(),
    year: v.number(),
    duration: v.number(),
    rating: v.number(),
    posterUrl: v.string(),
    trailerUrl: v.optional(v.string()),
    price: v.number(),
    available: v.boolean(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const userProfile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();

    if (!userProfile || (userProfile.role !== "moderator" && userProfile.role !== "admin")) {
      throw new Error("Insufficient permissions");
    }

    const { movieId, ...updateData } = args;
    await ctx.db.patch(movieId, updateData);
  },
});

// Delete movie (admin only)
export const deleteMovie = mutation({
  args: { movieId: v.id("movies") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const userProfile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();

    if (!userProfile || userProfile.role !== "admin") {
      throw new Error("Insufficient permissions");
    }

    await ctx.db.delete(args.movieId);
  },
});
