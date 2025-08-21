  const axios = require("axios");
async function getPlayerData(uuid) {
    const apiKey = "6ce9ccbb-28ee-4d17-b50a-26c7edce0327"
    const hypixelUrl = `https://api.hypixel.net/player?key=${apiKey}&uuid=${uuid}`;
    const response = await axios.get(hypixelUrl, { timeout: 5000 });
    return response.data?.player || null;
  }

module.exports = { getPlayerData }