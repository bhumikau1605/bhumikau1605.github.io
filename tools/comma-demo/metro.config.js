const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');
const config = getDefaultConfig(__dirname);
const standIns = {
  'react-native-appwrite': 'demo/appwrite.js',
  'expo-camera': 'demo/camera.js',
};
config.resolver.resolveRequest = (context, name, platform) =>
  standIns[name]
    ? { type: 'sourceFile', filePath: path.join(__dirname, standIns[name]) }
    : context.resolveRequest(context, name, platform);
module.exports = config;
