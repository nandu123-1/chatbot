import { config } from 'dotenv';
config();

import '@/ai/flows/process-user-input-and-extract-keywords.ts';
import '@/ai/flows/match-extracted-keywords-against-predefined-rules.ts';
