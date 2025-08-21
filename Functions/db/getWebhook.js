const fs = require("fs");
const codesFile = "./../../codes.json"

function getWebhookByCode(code) {
  if (!code) return null;

  if (!fs.existsSync(codesFile)) return null;

  const data = JSON.parse(fs.readFileSync(codesFile));

  for (const giftName in data) {
    const entry = data[giftName].find(e => e.code === code);
    if (entry && entry.webhook) {
      return entry.webhook;
    }
  }

  return null;
}


module.exports = { getWebhookByCode }