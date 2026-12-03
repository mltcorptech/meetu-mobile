const path = require('node:path')
const { getDefaultConfig } = require('expo/metro-config')
const { withNativeWind } = require('nativewind/metro')

const config = getDefaultConfig(__dirname)
const nativewindPackage = require.resolve('nativewind/package.json')
const interopRuntime = require.resolve('react-native-css-interop/jsx-runtime', {
  paths: [path.dirname(nativewindPackage)],
})

config.resolver.extraNodeModules = {
  ...config.resolver.extraNodeModules,
  'react-native-css-interop': path.resolve(path.dirname(interopRuntime), '../..'),
}

module.exports = withNativeWind(config, { input: './global.css' })
