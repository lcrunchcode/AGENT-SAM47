require('dotenv').config();
const { initiateDeveloperControlledWalletsClient } = require('@circle-fin/developer-controlled-wallets');

async function debugConnection() {
    console.log("🕵️  AGENT SAM: Debug Connection Test\n");

    if (!process.env.CIRCLE_API_KEY) {
        console.log("📡 [MOCK] Fetching balance for wallet: mock_wallet_123");
        console.log("✅ Connected! Balances:\n   USDC: 100.00");
        return;
    }

    const client = initiateDeveloperControlledWalletsClient({
        apiKey: process.env.CIRCLE_API_KEY,
        entitySecret: process.env.ENTITY_SECRET,
        baseUrl: 'https://api-sandbox.circle.com'
    });

    try {
        console.log(`📡 Fetching balance for wallet: ${process.env.AGENT_WALLET_ID}`);
        const response = await client.listWalletTokenBalances({ id: process.env.AGENT_WALLET_ID });
        const balances = response.data?.tokenBalances ?? [];

        console.log("✅ Connected! Balances:");
        balances.forEach(b => console.log(`   ${b.token?.symbol ?? 'UNKNOWN'}: ${b.amount}`));
    } catch (err) {
        console.error("❌ CONNECTION FAILED:", err.response?.status || err.message);
    }
}
debugConnection();