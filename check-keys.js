require('dotenv').config();

console.log("--- AGENT SAM KEY CHECK ---");
console.log("Circle Key Loaded:      ", !!process.env.CIRCLE_API_KEY);
console.log("Agent Wallet Loaded:    ", !!process.env.AGENT_WALLET_ID);
console.log("Provider Wallet Loaded: ", !!process.env.PROVIDER_WALLET_ADDRESS);
console.log("Gemini Key Loaded:      ", !!process.env.GEMINI_API_KEY);
console.log("Tavily Key Loaded:      ", !!process.env.TAVILY_API_KEY);
console.log("AI/ML API Key Loaded:   ", !!process.env.AI_ML_API_KEY);
console.log("Featherless Key Loaded: ", !!process.env.FEATHERLESS_API_KEY);
console.log("---------------------------");

const errors = [];

if (!process.env.CIRCLE_API_KEY) errors.push("⚠️  CIRCLE_API_KEY is missing. Running in MOCK mode.");
if (!process.env.AGENT_WALLET_ID) errors.push("⚠️  AGENT_WALLET_ID is missing. Run createWallet.js first.");
if (!process.env.PROVIDER_WALLET_ADDRESS) errors.push("⚠️  PROVIDER_WALLET_ADDRESS is missing. Add your mock server wallet.");
if (!process.env.ARC_USDC_TOKEN_ID) errors.push("⚠️  ARC_USDC_TOKEN_ID is missing.");

if (errors.length === 0) {
    console.log("✅ All critical keys and addresses are present.");
} else {
    errors.forEach(e => console.error(e));
}