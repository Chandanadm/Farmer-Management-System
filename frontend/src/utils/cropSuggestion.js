module.exports = function getCropSuggestion(soil, irrigation) {
  if (soil === "Red Soil" && irrigation === "Borewell")
    return ["Ragi", "Groundnut", "Maize"];

  if (soil === "Black Soil")
    return ["Cotton", "Jowar", "Sunflower"];

  if (soil === "Alluvial Soil")
    return ["Rice", "Sugarcane", "Wheat"];

  return ["Mixed Crops"];
};
