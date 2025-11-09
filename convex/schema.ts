import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  movies: defineTable({
    title: v.string(),
    description: v.string(),
    genre: v.string(),
    year: v.number(),
    duration: v.number(), // in minutes
    rating: v.number(), // 1-10
    posterUrl: v.string(),
    trailerUrl: v.optional(v.string()),
    price: v.number(), // rental price
    available: v.boolean(),
    createdBy: v.id("users"),
  })
    .index("by_genre", ["genre"])
    .index("by_year", ["year"])
    .index("by_rating", ["rating"])
    .searchIndex("search_movies", {
      searchField: "title",
      filterFields: ["genre", "available"],
    }),

  rentals: defineTable({
    userId: v.id("users"),
    movieId: v.id("movies"),
    rentedAt: v.number(),
    expiresAt: v.number(),
    returned: v.boolean(),
  })
    .index("by_user", ["userId"])
    .index("by_movie", ["movieId"])
    .index("by_user_and_movie", ["userId", "movieId"]),

  userProfiles: defineTable({
    userId: v.id("users"),
    role: v.union(v.literal("user"), v.literal("moderator"), v.literal("admin")),
    firstName: v.string(),
    lastName: v.string(),
    phone: v.optional(v.string()),
  }).index("by_user", ["userId"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
