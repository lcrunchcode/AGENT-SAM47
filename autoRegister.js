/**
 * AGENT SAM: Entity Secret Registration (MOCK MODE)
 */
// Change this:
require('dotenv').config();

// To this:
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
async function directRegister() {
    console.log("🛠️  AGENT SAM: Registering Entity Secret with Circle... [MOCK MODE]\n");

    console.log(`🔑 API Key:     MOCK_API_KEY`);
    console.log(`🔐 Secret:      MOCK_SECRET`);

    console.log("📡 [MOCK] Verifying credentials with Circle sandbox...");

    setTimeout(() => {
        console.log("\n✅ [MOCK] REGISTRATION / VERIFICATION SUCCESSFUL!");
        console.log("📄 App ID: mock_app_id_777");
        console.log("\n👉 Next step: run `node createWallet.js`");
    }, 500);
}

directRegister();