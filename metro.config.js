const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

// Include PDF files as bundled assets
config.resolver.assetExts.push("pdf");

module.exports = withNativeWind(config, { input: "./src/styles/global.css" });
