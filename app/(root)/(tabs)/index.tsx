import GoogleTextInput from "@/components/GoogleTextInput";
import ScreenWrapper from "@/components/Layout/ScreenWrapper";
import Map from "@/components/Map";
import RideCard from "@/components/Rides/RideCard";
import { icons, images } from "@/constants";
import { rides } from "@/constants/rides";
import useLocationStore from "@/store";
import { Show, useClerk, useUser } from "@clerk/expo";
import { Link, useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";

import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import CustomButton from "@/components/CustomButton";
import * as Location from "expo-location";

export default function HomePage() {
  const { user } = useUser();
  const { signOut } = useClerk();

  const router = useRouter();

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [hasLocationPermissions, setHasLocationPermissions] = useState(false);

  const {
    setDestinationLocation,
    setUserLocation,
    userLatitude,
    userLongitude,
    destinationLatitude,
    destinationLongitude,
  } = useLocationStore();

  const [isLoading, setIsLoading] = useState(true);
  const [isFetchingLocation, setIsFetchingLocation] = useState(true);

  // Get logged-in user location
  const requestLocation = useCallback(async () => {
    try {
      setIsFetchingLocation(true);
      let { status } = await Location.requestBackgroundPermissionsAsync();

      if (status === Location.PermissionStatus.GRANTED) {
        setHasLocationPermissions(true);
      } else if (status === Location.PermissionStatus.UNDETERMINED) {
        await Location.requestBackgroundPermissionsAsync();
      } else {
        setHasLocationPermissions(false);
        setErrorMsg("Permission to access location was denied");
        return;
      }

      let location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      const userAddress = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude!,
        longitude: location.coords.longitude!,
      });

      const address = userAddress?.[0] ?? {};
      const fullAddress = `${address?.name}, ${address?.region}, ${address?.country} `;

      setUserLocation({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        address: fullAddress,
      });
    } catch (err) {
      console.error("requestLocation_error", err);
    } finally {
      setIsFetchingLocation(false);
    }
  }, [setUserLocation]);

  useEffect(() => {
    requestLocation();
  }, [requestLocation]);

  // Compute user email
  const userEmail = useMemo(() => {
    return user?.emailAddresses[0].emailAddress || "";
  }, [user?.emailAddresses]);

  // Compute recent rides
  const recentRides = useMemo(() => {
    return [...rides].slice(0, 5);
  }, []);

  const handleSignOut = async () => {
    try {
      Alert.alert("Logout", "Are you sure you want to logout", [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            await signOut();
            // Redirect to your desired page
            router.replace("/sign-in");
          },
        },
      ]);
    } catch (err) {
      // See https://clerk.com/docs/guides/development/custom-flows/error-handling
      // for more info on error handling
      console.error(JSON.stringify(err, null, 2));
    }
  };

  const handleDestinationPress = (location: {
    latitude: number;
    longitude: number;
    address: string;
  }) => {
    console.log("destination_location", location);

    setDestinationLocation(location);
    router.push("/(root)/find-ride");
  };

  // Loading state
  if (isFetchingLocation)
    return (
      <View style={{ flex: 1 }}>
        <ActivityIndicator size="small" color="#000" />
      </View>
    );

  return (
    <ScreenWrapper className="bg-general-500">
      <View className="p-5">
        <Show when="signed-out">
          <View className="flex flex-col gap-6">
            <Link href="/(auth)/sign-in">Sign in</Link>
            <Link href="/(auth)/sign-up">Sign up</Link>
          </View>
        </Show>
        <Show when="signed-in">
          <FlatList
            data={recentRides}
            renderItem={({ item }) => (
              <RideCard key={item.ride_id} ride={item} />
            )}
            ListEmptyComponent={() => (
              <View className="flex flex-col items-center justify-center p-8">
                {isLoading ? (
                  <ActivityIndicator size="small" color="#000" />
                ) : (
                  <>
                    <Image
                      source={images.noResult}
                      className="w-40 h-40 "
                      alt="No recent rides found"
                      resizeMode="contain"
                    />
                    <Text>No rides</Text>
                  </>
                )}
              </View>
            )}
            ListHeaderComponent={() => (
              <>
                <View className="flex flex-row items-center justify-between my-5">
                  <Text className="text-xl font-JakartaBold">
                    Welcome, {user?.firstName || userEmail} 👋
                  </Text>
                  <TouchableOpacity
                    onPress={handleSignOut}
                    className="justify-center items-center w-10 h-10 rounded-full bg-white"
                  >
                    <Image source={icons.out} className="w-4 h-4" />
                  </TouchableOpacity>
                </View>

                {/* Google text input */}
                <GoogleTextInput
                  icon={icons.search}
                  initialLocation={null}
                  containerClassname="bg-white shadow-md shadow-neutral-300"
                  handlePress={handleDestinationPress}
                />

                {/* Your current location */}
                <>
                  <Text className="text-xl font-JakartaBold mt-5 mb-3">
                    Your Current Location
                  </Text>
                  {hasLocationPermissions ? (
                    <View className="flex flex-row items-center bg-transparent h-[300px]">
                      <Map
                        hideRoute
                        initialRegion={{
                          latitude: userLatitude!,
                          longitude: userLongitude!,
                        }}
                        destinationLatitude={destinationLatitude || 0}
                        destinationLongitude={destinationLongitude || 0}
                      />
                    </View>
                  ) : (
                    <View className="my-4">
                      <CustomButton
                        title="Grant location access"
                        loading={isFetchingLocation}
                        loadingText="Requesting location..."
                        onPress={requestLocation}
                      />
                    </View>
                  )}
                </>
                <Text className="text-xl font-JakartaBold mt-5 mb-3">
                  Recent Rides
                </Text>
              </>
            )}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{}}
          />
        </Show>
      </View>
    </ScreenWrapper>
  );
}
