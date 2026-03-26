import { Image, View } from "react-native";

import { icons } from "@/constants";
import { Tabs } from "expo-router";

interface TabIconProps {
  focused?: boolean;
  icon?: any;
}

const TabIcon = ({ icon, focused }: TabIconProps) => (
  <View className={`flex flex-row justify-center items-center rounded-full`}>
    <View
      className={`rounded-xl w-14 h-14 items-center justify-center ${focused ? "bg-general-400" : ""}`}
    >
      <Image
        source={icon}
        tintColor="white"
        resizeMode="contain"
        className="w-8 h-8"
      />
    </View>
  </View>
);

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "white",
        tabBarInactiveTintColor: "white",
        tabBarShowLabel: false, // Do not show the text below the icon
        tabBarStyle: {
          backgroundColor: "#333333",
          position: "absolute",
          // bottom: 20,
          // height: Platform.select({ ios: 74, android: 80 }),
          height: 80,
          // paddingTop: Platform.select({ ios: 4, android: 0 }),
          justifyContent: "space-between",
          alignItems: "center",
          flexDirection: "row",
          elevation: 10, // ← Android: lifts it above content
          zIndex: 100,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.home} />
          ),
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: "Rides",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.list} />
          ),
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          title: "Chat",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.chat} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.profile} />
          ),
        }}
      />
    </Tabs>
  );
}
