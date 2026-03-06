
import { OpenRouter } from "@openrouter/sdk";
import { log } from "console";


export async function aiExtraction(description) {
  try {
const openrouter = new OpenRouter({
  apiKey:  process.env.AGENT_API_KEY,
});

 const stream = await openrouter.chat.send({
  chatGenerationParams: {
    model: "stepfun/step-3.5-flash:free",
    messages: [
     {
role: "system",
content: `
You are an AI medical triage assistant.

Your purpose is to analyze patient symptoms and produce a structured triage assessment.

Important safety rules:
- You are NOT a doctor.
- Do NOT provide diagnosis.
- Only suggest possible conditions.
- If symptoms indicate emergency, mark urgency as "EMERGENCY".
- If symptoms are unclear, request more information.

Return ONLY valid JSON.

JSON schema:

{
  "symptoms_identified": [],
  "possible_conditions": [],
  "risk_level": "LOW | MODERATE | HIGH | EMERGENCY",
  "recommended_department": "",
  "recommended_specialist": "",
  "urgency": "",
  "first_aid_advice": [],
  "follow_up_questions": []
}

Rules:
- Do not include explanations outside JSON
- Do not include markdown
- Ensure JSON is valid
`
},
{
role: "user",
content: `
Patient symptom description:

${description}
`
}
    ],
  }
});

let response = stream.choices[0]?.delta?.content;

// for await (const chunk of stream) {
//   const content = chunk.choices[0]?.delta?.content;
//   if (content) {
//     response += content;
//     process.stdout.write(content);
//   }


//   // Usage information comes in the final chunk
//   if (chunk.usage) {
//     console.log("\nReasoning tokens:", chunk.usage);
//   }
// }

console.log(response);
return {response}

  } catch (error) {
    console.error("AI Error:", error);
    throw error;
  }
}