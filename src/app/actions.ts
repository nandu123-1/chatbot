'use server';

import { processUserInputAndExtractKeywords } from '@/ai/flows/process-user-input-and-extract-keywords';
import { matchExtractedKeywordsAgainstPredefinedRules } from '@/ai/flows/match-extracted-keywords-against-predefined-rules';

export type Rule = {
  keywords: string[];
  response: string;
};

export async function getChatbotResponse(userInput: string, rules: Rule[]): Promise<string> {
  if (!userInput.trim()) {
    return "Please say something.";
  }

  try {
    const { keywords } = await processUserInputAndExtractKeywords({ userInput });

    if (keywords.length === 0) {
      return "I'm not sure how to respond to that. Try asking something else or check your custom rules.";
    }

    const { response, ruleMatched } = await matchExtractedKeywordsAgainstPredefinedRules({ keywords, rules });
    
    if (ruleMatched) {
      return response;
    } else {
      return "I'm not sure how to respond to that. Try adding a rule for it or asking something else.";
    }

  } catch (error) {
    console.error("Error getting chatbot response:", error);
    return "Sorry, something went wrong on my end. Please try again later.";
  }
}
