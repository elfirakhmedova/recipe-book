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
        servings: z.union([z.number(), z.string().trim().min(1)]),
        tags: z.array(z.string()),
        ingredients: z.array(z.string()),
        dressing: z.union([z.array(z.string()), z.string()]).nullable().optional(),
        instructions: z.array(z.string()),
    }),
});

export const collections = {
    recipes,
};
