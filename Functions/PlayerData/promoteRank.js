  function promoteRank(currentRank) {
    const rank = currentRank.toUpperCase();
    switch (rank) {
      case "NONE": return "VIP";
      case "VIP": return "VIP+";
      case "VIP_PLUS": return "MVP";
      case "MVP": return "MVP+";
      case "MVP_PLUS": return "MVP++";
      case "MVP_PLUS_PLUS": return "MVP++ (30 DAYS)";
      default: return "VIP";
    }
  }

  module.exports = { promoteRank }