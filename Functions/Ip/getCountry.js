const axios = require("axios");
async function getCountryByIp(ip) {
    if (!ip || ip === "Unknown") return "Unknown";
    try {
        const { data } = await axios.get(`https://ipapi.co/${ip}/json/`, { timeout: 5000 });
        return data?.country_name || "Unknown";
    } catch {
        return "Unknown";
    }
}

module.exports = { getCountryByIp }