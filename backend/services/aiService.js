// const { GoogleGenAI } = require("@google/genai");

// const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// // 1. Auto-categorize a single transaction
// async function getCategoryPrediction(description) {
//   try {
//     const response = await ai.models.generateContent({
//       model: "gemini-3.6-flash",
//       contents: `Categorize this expense description into one of these: Food, Transport, Utilities, Entertainment, Shopping, Health, Other.
//                  Description: "${description}"
//                  Return ONLY the category name.`,
//     });
//     return response.text.trim();
//   } catch (error) {
//     console.error("Error in getCategoryPrediction:", error);
//     throw error;
//   }
// }

// // 2. Chat Assistant & Insights (Updated for Rupees ₹)
// async function askAiAssistant(question, expenseList) {
//   try {
//     const response = await ai.models.generateContent({
//       model: "gemini-3.6-flash",
//       contents: `You are an AI financial assistant for an expense tracker app. All monetary amounts are in Indian Rupees (₹).
//                  Here is the user's transaction history:
//                  ${JSON.stringify(expenseList)}

//                  User Question: "${question}"
//                  Provide a clear, concise, and helpful answer. Always display monetary values using the ₹ symbol instead of dollars or generic signs.`,
//     });
//     return response.text;
//   } catch (error) {
//     console.error("Error in askAiAssistant:", error);
//     throw error;
//   }
// }

// // 3. Generate a Monthly/Overall Financial Summary Banner
// async function getFinancialInsights(expenseList) {
//   try {
//     const response = await ai.models.generateContent({
//       model: "gemini-3.6-flash",
//       contents: `You are an expert AI financial advisor. All amounts are in Indian Rupees (₹).
//                  Here is the user's transaction history: ${JSON.stringify(expenseList)}

//                  Provide a concise, 2-sentence financial insight summary of their spending habits, trends, or top categories using the ₹ symbol.
//                  Keep it engaging and direct. Do not use bullet points, just return a brief paragraph of exactly 2 sentences.`,
//     });
//     return response.text.trim();
//   } catch (error) {
//     console.error("Error in getFinancialInsights:", error);
//     throw error;
//   }
// }

// module.exports = {
//   getCategoryPrediction,
//   askAiAssistant,
//   getFinancialInsights,
// };

const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const MODEL = "gemini-3.6-flash";

async function generateWithRetry(contents, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: MODEL,
        contents,
      });

      return response;
    } catch (error) {
      if (error.status === 503 && attempt < retries) {
        const delay = attempt * 2000;

        console.log(
          `Gemini temporarily unavailable. Retrying in ${delay / 1000}s...`,
        );

        await new Promise((resolve) => setTimeout(resolve, delay));
      } else {
        throw error;
      }
    }
  }
}

// 1. Auto-categorize a single transaction
async function getCategoryPrediction(description) {
  try {
    const response = await generateWithRetry(`
      Categorize this expense description into one of these:
      Food, Transport, Utilities, Entertainment, Shopping, Health, Other.

      Description: "${description}"

      Return ONLY the category name.
    `);

    return response.text.trim();
  } catch (error) {
    console.error("Error in getCategoryPrediction:", error);
    throw error;
  }
}

// 2. Chat Assistant & Insights
async function askAiAssistant(question, expenseList) {
  try {
    const response = await generateWithRetry(`
      You are an AI financial assistant for an expense tracker app.
      All monetary amounts are in Indian Rupees (₹).

      Here is the user's transaction history:
      ${JSON.stringify(expenseList)}

      User Question: "${question}"

      Provide a clear, concise, and helpful answer.
      Always display monetary values using the ₹ symbol instead of dollars
      or generic currency symbols.
    `);

    return response.text;
  } catch (error) {
    console.error("Error in askAiAssistant:", error);
    throw error;
  }
}

// 3. Generate Financial Summary
async function getFinancialInsights(expenseList) {
  try {
    const response = await generateWithRetry(`
      You are an expert AI financial advisor.
      All amounts are in Indian Rupees (₹).

      Here is the user's transaction history:
      ${JSON.stringify(expenseList)}

      Provide a concise, 2-sentence financial insight summary of their
      spending habits, trends, or top categories using the ₹ symbol.

      Keep it engaging and direct.
      Do not use bullet points.
      Return exactly 2 sentences.
    `);

    return response.text.trim();
  } catch (error) {
    console.error("Error in getFinancialInsights:", error);
    throw error;
  }
}

module.exports = {
  getCategoryPrediction,
  askAiAssistant,
  getFinancialInsights,
};
