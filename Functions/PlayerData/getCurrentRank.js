  function getCurrentRank(playerData) {
    if (playerData.rank && playerData.rank !== "NONE") return playerData.rank;
    if (playerData.monthlyPackageRank && playerData.monthlyPackageRank !== "NONE") return playerData.monthlyPackageRank;
    if (playerData.newPackageRank && playerData.newPackageRank !== "NONE") return playerData.newPackageRank;
    return "None";
  }

  module.exports = { getCurrentRank }