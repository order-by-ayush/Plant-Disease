import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

export const ai = genkit({
  plugins: [
    googleAI({
      projectId: 'studio-4293394437-71df6',
    }),
  ],
  model: 'googleai/gemini-pro',
});
