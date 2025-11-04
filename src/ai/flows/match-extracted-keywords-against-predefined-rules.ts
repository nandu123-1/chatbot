'use server';

/**
 * @fileOverview Matches extracted keywords against predefined rules to identify the appropriate response.
 *
 * - matchExtractedKeywordsAgainstPredefinedRules - A function that matches keywords against rules.
 * - MatchExtractedKeywordsInput - The input type for the matchExtractedKeywordsAgainstPredefinedRules function.
 * - MatchExtractedKeywordsOutput - The return type for the matchExtractedKeywordsAgainstPredefinedRules function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MatchExtractedKeywordsInputSchema = z.object({
  keywords: z.array(z.string()).describe('The extracted keywords from the user input.'),
  rules: z.array(
    z.object({
      keywords: z.array(z.string()).describe('Keywords associated with this rule.'),
      response: z.string().describe('The response to return if this rule matches.'),
    })
  ).describe('The set of predefined rules.'),
});
export type MatchExtractedKeywordsInput = z.infer<typeof MatchExtractedKeywordsInputSchema>;

const MatchExtractedKeywordsOutputSchema = z.object({
  response: z.string().describe('The identified response based on the matched rule, or a default response if no rule matches.'),
  ruleMatched: z.boolean().describe('Whether a rule has been matched or not')
});
export type MatchExtractedKeywordsOutput = z.infer<typeof MatchExtractedKeywordsOutputSchema>;

export async function matchExtractedKeywordsAgainstPredefinedRules(
  input: MatchExtractedKeywordsInput
): Promise<MatchExtractedKeywordsOutput> {
  return matchExtractedKeywordsAgainstPredefinedRulesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'matchExtractedKeywordsAgainstPredefinedRulesPrompt',
  input: {schema: MatchExtractedKeywordsInputSchema},
  output: {schema: MatchExtractedKeywordsOutputSchema},
  prompt: `You are a chatbot assistant. Given the extracted keywords from a user input and a set of predefined rules,
you will identify the most appropriate response. Each rule consists of keywords and a corresponding response.

Extracted Keywords: {{{keywords}}}

Rules:
{{#each rules}}
  - Keywords: {{{keywords}}}, Response: {{{response}}}
{{/each}}

Identify the response that best matches the extracted keywords. If no rule matches the keywords, return a default response
indicating that no match was found.

Return the response and also return whether a rule has been matched or not.

If there are multiple rules that match, pick the one with the most keywords in common with the input.
`,
});

const matchExtractedKeywordsAgainstPredefinedRulesFlow = ai.defineFlow(
  {
    name: 'matchExtractedKeywordsAgainstPredefinedRulesFlow',
    inputSchema: MatchExtractedKeywordsInputSchema,
    outputSchema: MatchExtractedKeywordsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
