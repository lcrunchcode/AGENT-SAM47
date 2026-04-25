require('dotenv').config();
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;
const PROVIDER_WALLET = process.env.PROVIDER_WALLET_ADDRESS || "MOCK_PROVIDER_WALLET_ABC123";

const INSIGHTS = [
    { insight: "Bullish", confidence: 0.89 },
    { insight: "Bullish", confidence: 0.91 },
    { insight: "Neutral", confidence: 0.74 },
    { insight: "Bearish", confidence: 0.82 }
];
let insightIndex = 0;

app.get('/api/sentiment', (req, res) => {
    const paymentHash = req.headers['x-payment-hash'];

    if (!paymentHash) {
        return res.status(402).json({
            error: "Payment Required",
            amount: "0.001",
            currency: "USDC",
            destination: PROVIDER_WALLET,
            message: "Send 0.001 USDC to destination, then retry with TX ID in x-payment-hash header."
        });
    }

    const data = INSIGHTS[insightIndex % INSIGHTS.length];
    insightIndex++;

    return res.json({ ...data, paidWith: paymentHash, timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
    console.log(`📡 Agent SAM Data Provider live on port ${PORT}`);
    console.log(`   Mode: ${process.env.PROVIDER_WALLET_ADDRESS ? 'LIVE' : 'MOCK'}`);
    console.log(`   Provider wallet: ${PROVIDER_WALLET}\n`);
});