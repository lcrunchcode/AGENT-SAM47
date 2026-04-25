// Change this:
require('dotenv').config();

// To this:
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
require('dotenv').config();
const { initiateDeveloperControlledWalletsClient } = require('@circle-fin/developer-controlled-wallets');
const ARC_BLOCKCHAIN = 'ARB-SEPOLIA';

async function initWallet() {
    if (!process.env.CIRCLE_API_KEY) {
        console.log("🚀 [MOCK] Creating Wallet...\n✅ SUCCESS! \nAGENT_WALLET_ID=mock_123\nAGENT_WALLET_ADDRESS=0xMock");
        return;
    }

    const client = initiateDeveloperControlledWalletsClient({
        apiKey: process.env.CIRCLE_API_KEY,
        entitySecret: process.env.ENTITY_SECRET,
        baseUrl: 'https://api-sandbox.circle.com'
    });

    try {
        const setResponse = await client.createWalletSet({ name: "Agent Sam Main" });
        const setId = setResponse.data?.walletSet?.id;

        const walletResponse = await client.createWallets({
            accountType: 'SCA', blockchains: [ARC_BLOCKCHAIN], count: 1, walletSetId: setId
        });

        const wallet = walletResponse.data?.wallets?.[0];
        console.log(`\n✅ LIVE WALLET CREATED!\nAGENT_WALLET_ID=${wallet.id}\nAGENT_WALLET_ADDRESS=${wallet.address}`);
    } catch (error) {
        console.error("❌ Live Wallet Creation Failed:", error.response?.data || error.message);
    }
}
initWallet();