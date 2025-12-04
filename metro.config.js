const { getDefaultConfig } = require('expo/metro-config');
const { mergeConfig } = require('@react-native/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config1 = getDefaultConfig(__dirname);

const config2 = {
  resetCache: true,
};

module.exports = mergeConfig(config1, config2);
