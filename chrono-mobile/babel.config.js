module.exports = function (api) {
  api.cache(true);
  return {
    // babel-preset-expo (SDK 54) already injects the Reanimated/Worklets babel
    // plugin when react-native-reanimated is installed, so it must not be
    // listed manually. Reanimated 4 moved the plugin to react-native-worklets
    // and adding it twice breaks the worklet transform.
    presets: ['babel-preset-expo'],
  };
};
