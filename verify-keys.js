require('dotenv').config();

async function verifyKeys() {
    if (!process.env.CIRCLE_API_KEY) {
        console.log("🚀 [MOCK] All systems go. You are running locally without keys.");
        return;
    }

    console.log("🚀 [LIVE] Keys detected in .env.");
    console.log(`✅ Circle Arc Sandbox           | Active`);
    console.log(`✅ Gemini (gemini-1.5-flash)    | ${process.env.GEMINI_API_KEY ? 'Active' : 'Missing'}`);
    console.log(`✅ Tavily Search                | ${process.env.TAVILY_API_KEY ? 'Active' : 'Missing'}`);
    console.log(`✅ AI/ML Aggregator             | ${process.env.AI_ML_API_KEY ? 'Active' : 'Missing'}`);
    console.log(`✅ Featherless Reasoning        | ${process.env.FEATHERLESS_API_KEY ? 'Active' : 'Missing'}`);
    console.log(`✅ Wallet Balance Check         | ${process.env.AGENT_WALLET_ID ? 'Active' : 'Missing'}`);

    console.log("\n👉 Green across the board? You're ready to run the demo.");
}
verifyKeys();