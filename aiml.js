require('dotenv').config();
const axios = require('axios');

async function getAggregatedModelData(prompt) {
    // 1. Missing Key = MOCK MODE
    if (!process.env.AI_ML_API_KEY) {
        console.log("⚡ [MOCK AI/ML] Aggregator skipped. Generating local fallback...");

        await new Promise(resolve => setTimeout(resolve, 500));

        return {
            source: "Mock Aggregator",
            result: "Testnet conditions are optimal for execution."
        };
    }

    // 2. Key Present = LIVE MODE
    console.log("⚡ [LIVE AI/ML] Fetching from AI/ML API Aggregator...");
    try {
        const response = await axios.post(
            `${process.env.AI_ML_BASE_URL || 'https://api.aimlapi.com'}/v1/chat/completions`,
            {
                model: "gpt-4o", // Or whichever model you intend to route through them
                messages: [{ role: "user", content: prompt }]
            },
            {
                headers: {
                    'Authorization': `Bearer ${process.env.AI_ML_API_KEY}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        return {
            source: "Live Aggregator",
            result: response.data.choices[0].message.content
        };
    } catch (error) {
        console.error("❌ Live AI/ML Request Failed:", error.response?.data || error.message);
        throw error;
    }
}

module.exports = { getAggregatedModelData };