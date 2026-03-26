import { icons } from "@/constants";
import { Image, View } from "react-native";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";

interface GoogleTextInputProps {
  icon: any;
  initialLocation: string | null;
  containerClassname?: string;
  textInputBackgroundColor?: string;
  handlePress?: (location: {
    latitude: number;
    longitude: number;
    address: string;
  }) => void;
}

const googlePlacesApiKey = process.env.EXPO_PUBLIC_GOOGLE_API_KEY;

export default function GoogleTextInput({
  icon,
  initialLocation,
  containerClassname,
  textInputBackgroundColor,
  handlePress,
}: GoogleTextInputProps) {
  return (
    <View
      className={`flex flex-row items-center justify-center relative z-50 rounded-xl ${containerClassname} mb-5`}
    >
      <GooglePlacesAutocomplete
        fetchDetails={true}
        query={{
          key: googlePlacesApiKey,
          language: "en-GB",
        }}
        placeholder="Where do you want to go?"
        debounce={300}
        styles={{
          textInput: {
            backgroundColor: textInputBackgroundColor || "#fff",
            fontSize: 16,
            marginTop: 5,
            width: "100%",
            borderRadius: 200,
          },
          textInputContainer: {
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 20,
            marginHorizontal: 20,
            position: "relative",
            shadowColor: "#d4d4d4",
          },
          listView: {
            top: 0,
            zIndex: 99,
            width: "100%",
            position: "relative",
            borderRadius: 10,
            shadowColor: "#d4d4d4",
            borderTopRightRadius: 0,
            borderTopLeftRadius: 0,
            backgroundColor: textInputBackgroundColor || "#fff",
          },
        }}
        onPress={(data, details = null) =>
          handlePress?.({
            latitude: details?.geometry?.location?.lat!,
            longitude: details?.geometry?.location?.lng!,
            address: data.description,
          })
        }
        renderLeftButton={() => (
          <View className="h-6 w-6 justify-center items-center">
            <Image
              source={icon ?? icons.search}
              className="w-6 h-6"
              resizeMode="contain"
            />
          </View>
        )}
        textInputProps={{
          placeholderTextColor: "gray",
          placeholder: initialLocation ?? "Where do you want to go?",
        }}
      />
    </View>
  );
}
