const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

const envPath = path.resolve(__dirname, '..', '.env');
const result = dotenv.config({ path: envPath });

if (result.error && result.error.code !== 'ENOENT') {
  throw result.error;
}

const tenantId = process.env.tenant_id || process.env.TENANT_ID;
const clientId = process.env.client_id || process.env.CLIENT_ID;

if (!tenantId) {
  throw new Error(`Missing tenant_id in ${envPath} or the process environment.`);
}

if (!clientId) {
  throw new Error(`Missing client_id in ${envPath} or the process environment.`);
}

const outputPath = path.resolve(__dirname, '..', 'src', 'assets', 'env.js');
const runtimeConfig = `window.__env = ${JSON.stringify({
  tenant_id: tenantId,
  client_id: clientId
})};\n`;

fs.writeFileSync(outputPath, runtimeConfig);
