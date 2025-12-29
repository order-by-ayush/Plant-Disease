// IMPORTANT: This line must be at the very top to ensure
// environment variables are loaded before any other code runs.
import 'dotenv/config';
import '@/ai/genkit'; // This line is crucial to load the genkit configuration.
import '@/ai/flows/diagnose-plant-disease-and-suggest-remedies.ts';
