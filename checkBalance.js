require('dotenv').config();
const axios = require('axios');

async function deepPulseCheck() {
    if (!process.env.CIRCLE_API_KEY) {
        console.log("🕵️  [MOCK] Checking Wallet Balance...\n✅ 100.00 USDC");
        return;
    }

    try {
        const response = await axios.get(`https://api-sandbox.circle.com/v1/w3s/wallets/${process.env.AGENT_WALLET_ID}/balances`, {
            headers: { 'authorization': `Bearer ${process.env.CIRCLE_API_KEY}` }
        });
        const balances = response.data?.data?.tokenBalances ?? [];
        console.log("✅ LIVE BALANCE RETRIEVED:");
        balances.forEach(b => console.log(`   ${b.token?.symbol}: ${b.amount}`));
    } catch (err) {
        console.error("❌ Balance fetch failed:", err.response?.status || err.message);
    }
}
deepPulseCheck();