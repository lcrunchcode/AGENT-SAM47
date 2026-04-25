require('dotenv').config();
const { getInsightWithPayment } = require('./x402-client');

const WALLET_ID = process.env.AGENT_WALLET_ID || "MOCK_AGENT_WALLET_999";
const TOTAL_TRADES = 55;
const DELAY_MS = 500;

async function runDemo() {
    console.log("══════════════════════════════════════════");
    console.log(`🚀 AGENT SAM MISSION START [${process.env.CIRCLE_API_KEY ? 'LIVE' : 'MOCK'} MODE]`);
    console.log(`   Wallet: ${WALLET_ID}`);
    console.log("══════════════════════════════════════════\n");

    let successCount = 0;

    for (let i = 1; i <= TOTAL_TRADES; i++) {
        console.log(`\n--- Trade #${i} of ${TOTAL_TRADES} ---`);
        try {
            const insight = await getInsightWithPayment(WALLET_ID);
            console.log(`🧠 Signal: ${insight.insight} (${(insight.confidence * 100).toFixed(1)}%)`);
            successCount++;
        } catch (err) {
            console.error(`❌ Trade #${i} Failed: ${err.message}`);
            if (err.message.includes('Cannot reach server')) break;
        }
        if (i < TOTAL_TRADES) await new Promise(resolve => setTimeout(resolve, DELAY_MS));
    }
    console.log(`\n🏁 MISSION COMPLETE. Successful trades: ${successCount}`);
}
runDemo();