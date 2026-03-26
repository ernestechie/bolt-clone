import CustomButton from "@/components/CustomButton";
import DriverCard from "@/components/Driver/DriverCard";
import RideLayout from "@/components/Layout/RideLayout";

import { useDriverStore } from "@/store";
import { MarkerData } from "@/types/type";
import { router } from "expo-router";
import { FlatList, View } from "react-native";

export default function ConfirmRide() {
  const { drivers, selectedDriver, setSelectedDriver } = useDriverStore();

  return (
    <RideLayout title="Choose a Driver" snapPoints={["65%", "85%"]}>
      <FlatList
        data={drivers}
        renderItem={({ item }) => (
          <DriverCard
            item={item as unknown as MarkerData}
            key={item.id}
            selected={selectedDriver}
            setSelected={() => setSelectedDriver(item.id)}
          />
        )}
        ListFooterComponent={() => (
          <View className="mx-5 mt-10">
            <CustomButton
              title="Select ride"
              onPress={() => router.push("/(root)/book-ride")}
            />
          </View>
        )}
      />
    </RideLayout>
  );
}
