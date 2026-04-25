import { openai } from './openai';

export async function moderateMessage(message) {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are an AI moderator for a student election feedback system. Classify the message for toxicity, urgency, category (Bullying, Suggestion, Facilities, Academic, Mental Health, Other), safety risk, and whether it should be flagged. Return JSON format with fields: isToxic (boolean), urgency (Low, Medium, High, Critical), category (string), safetyRisk (boolean), isFlagged (boolean), cleanedMessage (string)."
        },
        {
          role: "user",
          content: message
        }
      ],
      response_format: { type: "json_object" },
    });
    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    console.error("Moderation error:", error);
    return null;
  }
}
