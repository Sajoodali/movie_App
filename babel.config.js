// babel.config.js

module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"], // <-- Preset sirf yeh rahega
    plugins: [
      "nativewind/babel", // <-- NativeWind ko yahan plugins mein add karein
      "react-native-reanimated/plugin", // <-- Yeh reanimated ke liye hai, (agar install kiya hai toh rakhein)
    ],
  };
};