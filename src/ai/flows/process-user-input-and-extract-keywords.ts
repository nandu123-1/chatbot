'use server';
/**
 * @fileOverview Processes user input and extracts relevant keywords using GenAI.
 *
 * @function processUserInputAndExtractKeywords - Processes user input and extracts relevant keywords.
 * @typedef {Object} ProcessUserInputAndExtractKeywordsInput - The input type for the processUserInputAndExtractKeywords function.
 * @property {string} userInput - The user's input string.
 *
 * @typedef {Object} ProcessUserInputAndExtractKeywordsOutput - The output type for the processUserInputAndExtractKeywords function.
 * @property {string[]} keywords - An array of extracted keywords from the user input.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProcessUserInputAndExtractKeywordsInputSchema = z.object({
  userInput: z.string().describe('The user\'s input string.'),
});
export type ProcessUserInputAndExtractKeywordsInput = z.infer<typeof ProcessUserInputAndExtractKeywordsInputSchema>;

const ProcessUserInputAndExtractKeywordsOutputSchema = z.object({
  keywords: z.array(z.string()).describe('An array of extracted keywords from the user input.'),
});
export type ProcessUserInputAndExtractKeywordsOutput = z.infer<typeof ProcessUserInputAndExtractKeywordsOutputSchema>;

export async function processUserInputAndExtractKeywords(
  input: ProcessUserInputAndExtractKeywordsInput
): Promise<ProcessUserInputAndExtractKeywordsOutput> {
  return processUserInputAndExtractKeywordsFlow(input);
}

const extractKeywordsPrompt = ai.definePrompt({
  name: 'extractKeywordsPrompt',
  input: {schema: ProcessUserInputAndExtractKeywordsInputSchema},
  output: {schema: ProcessUserInputAndExtractKeywordsOutputSchema},
  prompt: `Extract the keywords from the following user input:\n\n{{userInput}}\n\nKeywords:`, 
});

const processUserInputAndExtractKeywordsFlow = ai.defineFlow(
  {
    name: 'processUserInputAndExtractKeywordsFlow',
    inputSchema: ProcessUserInputAndExtractKeywordsInputSchema,
    outputSchema: ProcessUserInputAndExtractKeywordsOutputSchema,
  },
  async input => {
    const {output} = await extractKeywordsPrompt(input);
    return output!;
  }
);
