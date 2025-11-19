'use server';

/**
 * @fileOverview A flow to generate initial FAQs for the HISEN website using AI.
 *
 * - generateInitialFAQ - A function that generates initial FAQs.
 * - GenerateInitialFAQInput - The input type for the generateInitialFAQ function.
 * - GenerateInitialFAQOutput - The return type for the generateInitialFAQ function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInitialFAQInputSchema = z.object({
  organizationName: z.string().describe('The name of the organization.'),
  organizationDescription: z.string().describe('A description of the organization and its mission.'),
  services: z.array(z.string()).describe('A list of services the organization provides.'),
});
export type GenerateInitialFAQInput = z.infer<typeof GenerateInitialFAQInputSchema>;

const GenerateInitialFAQOutputSchema = z.object({
  faqItems: z.array(
    z.object({
      question: z.string().describe('The FAQ question.'),
      answer: z.string().describe('The FAQ answer.'),
    })
  ).describe('A list of FAQ items, each with a question and an answer.'),
});
export type GenerateInitialFAQOutput = z.infer<typeof GenerateInitialFAQOutputSchema>;

export async function generateInitialFAQ(input: GenerateInitialFAQInput): Promise<GenerateInitialFAQOutput> {
  return generateInitialFAQFlow(input);
}

const generateInitialFAQPrompt = ai.definePrompt({
  name: 'generateInitialFAQPrompt',
  input: {schema: GenerateInitialFAQInputSchema},
  output: {schema: GenerateInitialFAQOutputSchema},
  prompt: `You are an AI assistant helping to generate an initial FAQ section for an organization.

  The organization is called {{organizationName}}.
  Here is a description of the organization: {{organizationDescription}}
  Here is a list of services the organization provides:
  {{#each services}}- {{this}}\n{{/each}}

  Generate a list of frequently asked questions (FAQs) with answers based on the organization's description and services.
  Each FAQ item should consist of a question and its corresponding answer.
  The generated FAQs should address common inquiries that users might have about the organization and its services.
  `,config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_NONE',
      },
    ],
  },
});

const generateInitialFAQFlow = ai.defineFlow(
  {
    name: 'generateInitialFAQFlow',
    inputSchema: GenerateInitialFAQInputSchema,
    outputSchema: GenerateInitialFAQOutputSchema,
  },
  async input => {
    const {output} = await generateInitialFAQPrompt(input);
    return output!;
  }
);
