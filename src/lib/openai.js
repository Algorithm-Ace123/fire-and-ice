import OpenAI from 'openai';

export const openai = new OpenAI({
  apiKey: process.env.ELECTIONS_CHATGPT_API_KEY,
});
