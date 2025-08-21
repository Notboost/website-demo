

const axios = require("axios");

async function lookupCode(code) {
  try {
    const res = await axios.post("https://papaya-whipdormouse.onpella.app/lookup", { code });
    console.log(res.data); // { giftName: "VIP", code: "OQWtPaA" }
  } catch (err) {
    console.error(err.response?.data || err.message);
  }
}

// Example usage
lookupCode("Tzzs6LA");
