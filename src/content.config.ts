import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			draft: z.boolean().optional(),
			heroImage: z.optional(image()),
		}),
});

const home = defineCollection({
	loader: glob({ base: './src/content/home', pattern: 'index.md' }),
	schema: ({ image }) =>
		z.object({
			slides: z
				.array(
					z.object({
						title: z.string(),
						image: image(),
						button: z.object({
							text: z.string(),
							href: z.string(),
						}),
					}),
				)
				.min(1),
		}),
});

export const collections = { blog, home };
