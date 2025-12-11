import dotenv from "dotenv";
dotenv.config();

import OpenAI from "openai";
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function getRecommendationIntent(userData) {
  console.log("📌 AI received userData:", userData);

  const prompt = `
You are an e-commerce product recommendation AI.

You MUST generate filters ONLY from the categories, tags, and price ranges that appear inside the user's cart or wishlist.

Do NOT invent new categories or tags.

User Data:
${JSON.stringify(userData)}

Rules:
1. Get all categories from cart + wishlist and choose from them only.
2. Get all tags from cart + wishlist and choose from them only.
3. priceRange must be between the minimum and maximum price of the user's cart/wishlist products.
4. Always return VALID JSON.

Example Output:
{
  "intent": "show_recommendations",
  "filters": {
    "categories": ["Shoes"],
    "tags": ["sports"],
    "priceRange": [800, 3000]
  },
  "limit": 20
}
`;



  const completion = await client.responses.create({
    model: "gpt-4.1-nano",
    input: prompt
  });

  const raw = completion.output[0].content[0].text;

  console.log("🤖 RAW AI:", raw);

  try {
    const parsed = JSON.parse(raw);
    return parsed;
  } catch (err) {
    console.log("❌ JSON error:", err.message);
    return { error: "INVALID_JSON", raw };
  }
}

// import dotenv from "dotenv";
// dotenv.config();

// import OpenAI from "openai";
// const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// /**
//  * Extract only JSON part from GPT-5-nano output.
//  * GPT-5 often adds: "Here is your JSON:" etc.
//  */
// function extractJSON(text) {
//   const match = text.match(/\{[\s\S]*\}/); // finds first {...} block
//   return match ? match[0] : null;
// }

// export async function getRecommendationIntent(userData) {
//   console.log("📌 AI received userData:", userData);

//   const prompt = `
// You are an e-commerce product recommendation AI.

// VERY IMPORTANT:
// ➡️ Output ONLY pure JSON.
// ➡️ Do NOT add explanations, text, or Markdown.
// ➡️ Your entire output MUST be ONLY a JSON object.

// Use ONLY categories/tags/prices from the user's cart or wishlist.
// Do NOT invent new categories or tags.

// User Data:
// ${JSON.stringify(userData)}

// Your Output JSON MUST follow this structure:
// {
//   "intent": "show_recommendations",
//   "filters": {
//     "categories": ["category1", "category2"],
//     "tags": ["tag1", "tag2"],
//     "priceRange": [minPrice, maxPrice]
//   },
//   "limit": 50
// }
// `;

//   const completion = await client.responses.create({
//     model: "gpt-5-nano",
//     input: prompt
//   });

//   const raw = completion.output[0].content[0].text;
//   console.log("🤖 RAW AI OUTPUT:", raw);

//   // Clean messy text → keep JSON only
//   const jsonText = extractJSON(raw);

//   if (!jsonText) {
//     console.log("❌ ERROR: No JSON detected in GPT output");
//     return {
//       success: false,
//       error: "NO_JSON_IN_OUTPUT",
//       raw
//     };
//   }

//   try {
//     const parsed = JSON.parse(jsonText);

//     // --- Fallbacks to prevent backend crash ---
//     if (!parsed.filters) parsed.filters = {};
//     if (!parsed.filters.categories) parsed.filters.categories = [];
//     if (!parsed.filters.tags) parsed.filters.tags = [];
//     if (!parsed.filters.priceRange) parsed.filters.priceRange = [0, 999999];

//     if (!parsed.limit) parsed.limit = 50;

//     return parsed;

//   } catch (err) {
//     console.log("❌ JSON PARSE ERROR:", err.message);
//     return {
//       success: false,
//       error: "JSON_PARSE_ERROR",
//       raw
//     };
//   }
// }
