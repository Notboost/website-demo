  const axios = require("axios");
  
  async function getUuid(ign) {
    const mojangUrl = `https://api.mojang.com/users/profiles/minecraft/${ign}`;
    const response = await axios.get(mojangUrl, { timeout: 5000 });
    return response.data?.id || null;
  }


module.exports = { getUuid }