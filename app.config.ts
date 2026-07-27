import type { ExpoConfig } from 'expo/config';

const config: ExpoConfig = {
    name: "app-structure-example",
    slug: "app-structure-example",
    scheme: "acme",
    userInterfaceStyle: "automatic",
    orientation: "default",
    web: {
      output: "static"
    },
    plugins: [
      "expo-router",
      "expo-status-bar",
       "expo-font"
    ],
 
}

export default config;