const { getDefaultConfig } = require("expo/metro-config");
const path = require("path");
const config = getDefaultConfig(__dirname);
const previousResolver = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (platform === "web" && process.env.EXPO_PUBLIC_PORTFOLIO_DEMO === "1" &&
      moduleName === "@react-native-async-storage/async-storage" &&
      !context.originModulePath.includes("node_modules") &&
      !context.originModulePath.endsWith("portfolioStorage.ts")) {
    return { type: "sourceFile", filePath: path.join(__dirname, "lib/portfolioStorage.ts") };
  }
  if (platform === "web" && moduleName === "react-native-svg" &&
      /react-native-body-highlighter/.test(context.originModulePath)) {
    return { type: "sourceFile", filePath: path.join(__dirname, "lib/bodySvgWeb.tsx") };
  }
  return previousResolver ? previousResolver(context, moduleName, platform) : context.resolveRequest(context, moduleName, platform);
};
module.exports = config;
