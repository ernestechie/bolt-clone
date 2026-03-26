import { icons } from "@/constants";
import { useRouter } from "expo-router";
import { PropsWithChildren, useRef } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

import useLocationStore from "@/store";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import Map from "../Map";

import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";

interface RideLayoutProps extends PropsWithChildren {
  title?: string;
  snapPoints?: string[];
}

export default function RideLayout({
  title,
  children,
  snapPoints,
}: RideLayoutProps) {
  const bottomSheetRef = useRef<BottomSheet>(null);

  const router = useRouter();
  const {
    destinationLatitude,
    destinationLongitude,
    userLatitude,
    userLongitude,
  } = useLocationStore();

  return (
    <GestureHandlerRootView>
      <View className="flex-1 bg-white">
        <View className="flex flex-col h-screen bg-blue-500">
          <View className="flex flex-row absolute z-10 top-16 items-center justify-start px-5">
            <TouchableOpacity onPress={() => router.back()}>
              <View className="w-12 h-12 bg-white rounded-full items-center justify-center">
                <Image
                  source={icons.backArrow}
                  className="w-6 h-6"
                  resizeMode="contain"
                />
              </View>
            </TouchableOpacity>
            <Text className="text-xl font-JakartaSemiBold ml-5">
              {title || "Go Back"}
            </Text>
          </View>
          {/*  */}
          <Map
            autoMoveToDestinationLocation
            initialRegion={{
              latitude: userLatitude!,
              longitude: userLongitude!,
            }}
            destinationLatitude={destinationLatitude || 0}
            destinationLongitude={destinationLongitude || 0}
          />
        </View>

        <BottomSheet
          ref={bottomSheetRef}
          snapPoints={snapPoints || ["50%", "85%"]}
          index={0}
          keyboardBehavior="extend"
        >
          <BottomSheetView
            style={{
              flex: 1,
              padding: 20,
            }}
          >
            {children}
          </BottomSheetView>
        </BottomSheet>
      </View>
    </GestureHandlerRootView>
  );
}
