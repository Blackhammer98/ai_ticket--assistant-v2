import { createAgent, gemini } from "@inngest/agent-kit";

const analyzeTicket = async (ticket) => {
  console.log("-> Starting AI analysis for ticket:", ticket.title);
  const supportAgent = createAgent({
    model: gemini({
      model: "gemini-1.5-pro",
      apiKey: process.env.GEMINI_API_KEY,
    }),
    name: "AI Ticket Triage Assistant",
    system: `You are an expert AI assistant that processes technical support tickets. 

Your job is to:
1. Summarize the issue.
2. Estimate its priority.
3. Provide helpful notes and resource links for human moderators.
4. List relevant technical skills required.

IMPORTANT:
- Respond with *only* valid raw JSON.
- Do NOT include markdown, code fences, comments, or any extra formatting.
- The format must be a raw JSON object.

Repeat: Do not wrap your output in markdown or code fences.`,
  });

  const response =
    await supportAgent.run(`You are a ticket triage agent. Only return a strict JSON object with no extra text, headers, or markdown.
        
Analyze the following support ticket and provide a JSON object with:

- summary: A short 1-2 sentence summary of the issue.
- priority: One of "low", "medium", or "high".
- helpfulNotes: A detailed technical explanation that a moderator can use to solve this issue. Include useful external links or resources if possible.
- relatedSkills: An array of relevant skills required to solve the issue (e.g., ["React", "MongoDB"]).

Respond ONLY in this JSON format and do not include any other text or markdown in the answer:

{
"summary": "Short summary of the ticket",
"priority": "high",
"helpfulNotes": "Here are useful tips...",
"relatedSkills": ["React", "Node.js"]
}

---

Ticket information:

- Title: ${ticket.title}
- Description: ${ticket.description}`);

  const raw = response.output[0].content;
  console.log("-> Raw AI response received:", raw);

  try {
    const parsedResponse = JSON.parse(raw.trim());
    console.log("-> Successfully parsed JSON:", parsedResponse);
    // Attempt to parse the raw string directly first
    return parsedResponse;
  } catch (directParseError) {
    // If that fails, it's possible the model returned markdown.
    // Use the fallback regex to extract the content from the code block.
    try {
      const match = raw.match(/```json\s*([\s\S]*?)\s*```/i);
      if (match && match[1]) {
        const parsedMarkdown = JSON.parse(match[1]);
        // Log the successfully parsed JSON from markdown
        console.log(
          "-> Successfully parsed JSON from markdown:",
          parsedMarkdown
        );
        return parsedMarkdown;
      } else {
        console.error("Failed to find JSON in markdown and raw parse failed.");
        return null;
      }
    } catch (fallbackParseError) {
      console.error(
        "Failed to parse JSON from AI response:",
        fallbackParseError.message
      );
      return null;
    }
  }
};

export default analyzeTicket;
