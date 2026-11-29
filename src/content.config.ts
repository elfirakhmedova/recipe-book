import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const recipes = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/recipes" }),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        image: z.string().nullable().optional(),
        imageAlt: z.string().nullable().optional(),
        prepTime: z.number(),
        cookTime: z.number(),
        servings: z.number(),
        tags: z.array(z.string()),
        ingredients: z.array(z.string()),
        dressing: z.array(z.string()),
        instructions: z.array(z.string()),
    }),
});

export const collections = {
    recipes,
};