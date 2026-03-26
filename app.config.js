export default {
  expo: {
    userInterfaceStyle: "automatic",

    android: {
      package: "com.ernestechie.uberclone",
      permissions: [
        "ACCESS_FINE_LOCATION",
        "ACCESS_COARSE_LOCATION",
        "ACCESS_BACKGROUND_LOCATION", // ← add this
      ],
      config: {
        googleMaps: {
          apiKey: process.env.EXPO_PUBLIC_GOOGLE_API_KEY,
        },
      },
    },
    ios: {
      bundleIdentifier: "com.ernestechie.uberclone",
      config: {
        googleMapsApiKey: process.env.EXPO_PUBLIC_GOOGLE_API_KEY,
      },
    },
    plugins: [
      [
        "@stripe/stripe-react-native",
        {
          merchantIdentifier: "merchant.com.ernestechie.uberclone", // ← CHANGE THIS
          enableGooglePay: true,
        },
      ],
      [
        "expo-router",
        {
          origin: "http://192.168.0.146:8081", // ← your dev machine IP + Metro port
        },
      ],
    ],
  },
};
