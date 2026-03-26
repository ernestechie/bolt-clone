import CustomButton from "@/components/CustomButton";
import { onboarding } from "@/constants";
import { useRouter } from "expo-router";
import { useMemo, useRef, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Swiper from "react-native-swiper";

export default function Onboarding() {
  const [activeIndex, setActiveIndex] = useState(0);

  const swiperRef = useRef<Swiper>(null);
  const router = useRouter();

  const handleSkipOnboarding = () => {
    router.replace("/(auth)/sign-up");
  };

  const isLastSlide = useMemo(() => {
    return activeIndex === onboarding.length - 1;
  }, [activeIndex]);

  return (
    <SafeAreaView className="flex h-full items-center justify-between bg-white">
      <TouchableOpacity
        onPress={handleSkipOnboarding}
        className="w-full flex justify-end items-end p-5"
      >
        <Text className="text-black text-lg font-JakartaBold">Skip</Text>
      </TouchableOpacity>

      {/*
      Control the container View itself - it won't intercept touches, but its children (the swiper slides) still will. This lets swipe gestures work normally while stopping the Swiper from stealing the button tap below it.
        */}
      <Swiper
        ref={swiperRef}
        loop={false}
        dot={<View className="w-8 h-1 mx-1 bg-[#e2eaf0] rounded-full" />}
        activeDot={<View className="w-8 h-1 mx-1 bg-[#0286ff] rounded-full" />}
        scrollEnabled={true}
        removeClippedSubviews={false}
        onIndexChanged={setActiveIndex}
      >
        {onboarding.map((item) => (
          <View key={item.id}>
            <View className="w-full flex items-center justify-center">
              <Image
                source={item.image}
                className="w-80 h-80"
                resizeMethod="resize"
              />
            </View>
            <View className="flex flex-row items-center justify-center w-full mt-10">
              <Text className="text-black text-3xl font-bold mx-10 text-center">
                {item.title}
              </Text>
            </View>
            <View>
              <Text className="text-lg font-JakartaSemiBold text-[#858585] mx-10 mt-4 text-center">
                {item.description}
              </Text>
            </View>
          </View>
        ))}
      </Swiper>
      {/*  */}

      <CustomButton
        className="!w-11/12 mt-10 mx-auto"
        title={isLastSlide ? "Get started" : "Next"}
        onPress={() => {
          if (isLastSlide) {
            router.replace("/(root)/(tabs)");
            // router.replace("/(auth)/sign-up");
          } else {
            swiperRef.current?.scrollBy(1);
          }
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
