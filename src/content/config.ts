import { defineCollection, z } from 'astro:content';

const newsCollection = defineCollection({
	type: 'content',
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.date(),
		author: z.string().default('GovTech Team'),
		image: z.string().optional(),
        tags: z.array(z.string()).optional(),
        lang: z.enum(['en', 'km']),
	}),
});

const servicesCollection = defineCollection({
    type: 'content',
    schema: z.object({
        title: z.string(),
        description: z.string(),
        ministry: z.string(), // e.g., "Ministry of Public Works and Transport"
        ministryId: z.enum(['MPWT', 'MOC', 'GDT', 'MOI', 'MPTC']),
        icon: z.string(), 
        link: z.string().optional(), // External link to the actual portal
        price: z.string().optional(),
        duration: z.string().optional(),
        location: z.enum(['Online', 'In-Person', 'Hybrid']).default('Online'),
        requirements: z.array(z.string()).optional(),
        process: z.array(z.object({
            step: z.number(),
            title: z.string(),
            description: z.string(),
        })).optional(),
        lang: z.enum(['en', 'km']),
    })
});

const projectsCollection = defineCollection({
    type: 'content',
    schema: z.object({
        title: z.string(),
        status: z.enum(['Ongoing', 'Completed', 'Planned']),
        description: z.string(),
        image: z.string().optional(),
        completionDate: z.string().optional(),
        lang: z.enum(['en', 'km']),
    })
});

const faqCollection = defineCollection({
    type: 'content',
    schema: z.object({
        question: z.string(),
        answer: z.string(),
        category: z.enum(['General', 'Digital ID', 'Business', 'Tax']),
        lang: z.enum(['en', 'km']),
    })
});

export const collections = {
	'news': newsCollection,
    'services': servicesCollection,
    'projects': projectsCollection,
    'faq': faqCollection,
};
