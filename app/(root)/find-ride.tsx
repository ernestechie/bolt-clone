import CustomButton from "@/components/CustomButton";
import GoogleTextInput from "@/components/GoogleTextInput";
import RideLayout from "@/components/Layout/RideLayout";
import { icons } from "@/constants";
import useLocationStore from "@/store";
import { router } from "expo-router";
import { Text, View } from "react-native";

export default function FindRide() {
  const {
    destinationAddress,
    userAddress,
    setDestinationLocation,
    setUserLocation,
  } = useLocationStore();

  return (
    <RideLayout title="Ride" snapPoints={["85%"]}>
      <View className="my-2">
        <Text className="text-lg font-JakartaSemiBold mb-3">From</Text>
        <GoogleTextInput
          icon={icons.target}
          initialLocation={userAddress}
          containerClassname="bg-neutral-100"
          textInputBackgroundColor="#f5f5f5"
          handlePress={setUserLocation}
        />
      </View>
      <View className="my-2">
        <Text className="text-lg font-JakartaSemiBold mb-3">To</Text>
        <GoogleTextInput
          icon={icons.map}
          initialLocation={destinationAddress}
          containerClassname="bg-neutral-100"
          textInputBackgroundColor="transparent"
          handlePress={setDestinationLocation}
        />
      </View>
      <CustomButton
        title="Find now"
        onPress={() => router.push("/(root)/confirm-ride")}
      />
    </RideLayout>
  );
}
