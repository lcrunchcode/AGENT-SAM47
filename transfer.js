require('dotenv').config();
const { initiateDeveloperControlledWalletsClient } = require('@circle-fin/developer-controlled-wallets');
const { v4: uuidv4 } = require('uuid');

async function payForData(walletId, destinationAddress, amount = "0.001") {
    if (!process.env.CIRCLE_API_KEY) {
        console.log(`[MOCK] 💸 Initiating transfer: ${amount} USDC → ${destinationAddress}`);
        await new Promise(resolve => setTimeout(resolve, 300));
        const txId = "mock_tx_" + uuidv4().split('-')[0];
        console.log(`[MOCK] ✅ Transfer Submitted! TX ID: ${txId}`);
        return txId;
    }

    const client = initiateDeveloperControlledWalletsClient({
        apiKey: process.env.CIRCLE_API_KEY,
        entitySecret: process.env.ENTITY_SECRET,
        baseUrl: 'https://api-sandbox.circle.com'
    });

    console.log(`💸 Initiating live transfer: ${amount} USDC → ${destinationAddress}`);
    try {
        const response = await client.createTransfer({
            idempotencyKey: uuidv4(),
            walletId,
            destinationAddress,
            amounts: [amount],
            tokenId: process.env.ARC_USDC_TOKEN_ID,
            feeLevel: 'LOW'
        });
        const txId = response.data?.transfer?.id ?? response.data?.id;
        console.log(`✅ Live Transfer Submitted! TX ID: ${txId}`);
        return txId;
    } catch (error) {
        console.error("❌ Live Transfer Failed:", error.response?.data || error.message);
        throw error;
    }
}
module.exports = { payForData };