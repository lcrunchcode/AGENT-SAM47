require('dotenv').config();
const axios = require('axios');

async function getSearchData(query) {
    // 1. Missing Key = MOCK TAVILY
    if (!process.env.TAVILY_API_KEY) {
        console.log(`🔎 [MOCK TAVILY] Simulating search for: "${query}"`);

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 400));

        return {
            results: [
                { title: "Mock Market News", content: "Arc Testnet volume is surging today." },
                { title: "Crypto Trends", content: "AI agents are executing automated trades on Circle." }
            ]
        };
    }

    // 2. Key Present = LIVE TAVILY
    console.log(`🔎 [LIVE TAVILY] Searching web for: "${query}"`);
    try {
        const response = await axios.post('https://api.tavily.com/search', {
            api_key: process.env.TAVILY_API_KEY,
            query: query,
            search_depth: "basic"
        });
        return response.data;
    } catch (error) {
        console.error("❌ Live Tavily Request Failed:", error.response?.data || error.message);
        throw error;
    }
}

module.exports = { getSearchData };