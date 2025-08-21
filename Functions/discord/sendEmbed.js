const axios = require("axios");

async function SendEmbed(embedPayload, webhookUrl) {
  try {

    await axios.post(webhookUrl, embedPayload, {
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    console.error("Failed to send Discord embed:", err.message);
  }
}


module.exports = { SendEmbed }