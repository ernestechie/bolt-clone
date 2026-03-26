import { icons } from "@/constants";

import { usePathname, useRouter } from "expo-router";
import {
  Image,
  Platform,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const tabs = [
  { name: "index", route: "/(root)/(tabs)", icon: icons.home },
  { name: "history", route: "/(root)/(tabs)/history", icon: icons.list },
  { name: "chat", route: "/(root)/(tabs)/chat", icon: icons.chat },
  { name: "profile", route: "/(root)/(tabs)/profile", icon: icons.profile },
];

export default function CustomTabBar() {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <View
      style={{
        // position: "absolute",
        // bottom: insets.bottom + 10,
        // left: 40,
        // width: width - 80,
        width: "100%",
        height: Platform.select({ ios: 70, android: 72 }),
        backgroundColor: "#333333",
        borderRadius: 50,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-around",
        zIndex: 999,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 10,
      }}
    >
      {tabs.map((tab) => {
        const focused =
          pathname === tab.route ||
          (tab.name === "index" && (pathname === "/" || pathname === "/index"));

        return (
          <TouchableOpacity
            key={tab.name}
            onPress={() => router.push(tab.route as any)}
            activeOpacity={0.7}
            style={{
              flex: 1,
              alignItems: "center",
              justifyContent: "center",
              height: "100%",
            }}
          >
            <View
              style={{
                width: 52,
                height: 52,
                borderRadius: 50,
                alignItems: "center",
                justifyContent: "center",
              }}
              className={`${focused ? "bg-general-400" : "bg-transparent"}`}
            >
              <Image
                source={tab.icon}
                style={{ width: 28, height: 28 }}
                resizeMode="contain"
                tintColor="white"
              />
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
