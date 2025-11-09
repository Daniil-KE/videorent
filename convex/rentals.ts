import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

// Get user's rentals
export const getUserRentals = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const rentals = await ctx.db
      .query("rentals")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();

    const rentalsWithMovies = await Promise.all(
      rentals.map(async (rental) => {
        const movie = await ctx.db.get(rental.movieId);
        return { ...rental, movie };
      })
    );

    return rentalsWithMovies;
  },
});

// Check if user has active rental for a movie
export const hasActiveRental = query({
  args: { movieId: v.id("movies") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      return false;
    }

    const rental = await ctx.db
      .query("rentals")
      .withIndex("by_user_and_movie", (q) => 
        q.eq("userId", userId).eq("movieId", args.movieId)
      )
      .filter((q) => q.and(
        q.eq(q.field("returned"), false),
        q.gt(q.field("expiresAt"), Date.now())
      ))
      .first();

    return !!rental;
  },
});

// Rent a movie
export const rentMovie = mutation({
  args: { 
    movieId: v.id("movies"),
    days: v.number(), // rental duration in days
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const movie = await ctx.db.get(args.movieId);
    if (!movie || !movie.available) {
      throw new Error("Movie not available");
    }

    // Check if user already has active rental
    const existingRental = await ctx.db
      .query("rentals")
      .withIndex("by_user_and_movie", (q) => 
        q.eq("userId", userId).eq("movieId", args.movieId)
      )
      .filter((q) => q.and(
        q.eq(q.field("returned"), false),
        q.gt(q.field("expiresAt"), Date.now())
      ))
      .first();

    if (existingRental) {
      throw new Error("You already have an active rental for this movie");
    }

    const now = Date.now();
    const expiresAt = now + (args.days * 24 * 60 * 60 * 1000);

    return await ctx.db.insert("rentals", {
      userId,
      movieId: args.movieId,
      rentedAt: now,
      expiresAt,
      returned: false,
    });
  },
});

// Return a movie
export const returnMovie = mutation({
  args: { rentalId: v.id("rentals") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    const rental = await ctx.db.get(args.rentalId);
    if (!rental || rental.userId !== userId) {
      throw new Error("Rental not found");
    }

    await ctx.db.patch(args.rentalId, { returned: true });
  },
});

// Get all rentals (admin only)
export const getAllRentals = query({
  args: {},
  handler: async (ctx) => {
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

    const rentals = await ctx.db.query("rentals").collect();
    
    const rentalsWithDetails = await Promise.all(
      rentals.map(async (rental) => {
        const movie = await ctx.db.get(rental.movieId);
        const user = await ctx.db.get(rental.userId);
        const userProfile = await ctx.db
          .query("userProfiles")
          .withIndex("by_user", (q) => q.eq("userId", rental.userId))
          .unique();
        
        return { 
          ...rental, 
          movie, 
          user: {
            ...user,
            profile: userProfile
          }
        };
      })
    );

    return rentalsWithDetails;
  },
});
