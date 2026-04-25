/**
 * AGENT SAM: x402 Handshake Client (MOCK MODE)
 */
require('dotenv').config();
const axios = require('axios');
const { payForData } = require('./transfer');

const SERVER_URL = process.env.SERVER_URL || 'http://localhost:3000';

async function getInsightWithPayment(walletId) {
    const safeWalletId = walletId || "MOCK_WALLET_ID";

    let response;
    try {
        response = await axios.get(`${SERVER_URL}/api/sentiment`, { timeout: 15000 });
        return response.data;
    } catch (err) {
        if (!err.response) {
            throw new Error(`[x402-client] Cannot reach server at ${SERVER_URL}. Make sure server.js is running.`);
        }

        if (err.response.status !== 402) {
            throw new Error(`[x402-client] Unexpected status ${err.response.status}`);
        }

        const { destination, amount } = err.response.data;

        console.log(`💰 402 Payment Required — paying ${amount ?? "0.001"} USDC → ${destination}`);

        const txId = await payForData(safeWalletId, destination, amount ?? "0.001");
        console.log(`✅ Payment sent! TX: ${txId}`);

        try {
            const retryResponse = await axios.get(`${SERVER_URL}/api/sentiment`, {
                headers: { 'x-payment-hash': txId },
                timeout: 15000
            });
            return retryResponse.data;
        } catch (retryErr) {
            throw new Error(`[x402-client] Payment sent but retry failed.`);
        }
    }
}

module.exports = { getInsightWithPayment };