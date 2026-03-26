import { images } from "@/constants";
import { useRouter } from "expo-router";
import { Image, Text, View } from "react-native";
import ReactNativeModal from "react-native-modal";
import CustomButton from "../CustomButton";

interface SuccessModalProps {
  title?: string;
  message?: string;
  isVisible: boolean;
  onVisibilityChange?: () => void;
}

export default function SuccessModal({
  title,
  message,
  isVisible,
  onVisibilityChange,
}: SuccessModalProps) {
  const router = useRouter();

  if (!isVisible) return null;

  return (
    <ReactNativeModal isVisible={isVisible}>
      <View className="bg-white p-8 rounded-2xl min-h-80">
        <Image source={images.check} className="w-28 h-28 my-5 mx-auto" />
        <Text className="text-3xl font-JakartaBold text-center">
          {title || "Verified"}
        </Text>
        <Text className="text-base font-Jakarta text-center my-6">
          {message || "You have successfully verified your account!"}
        </Text>
        <CustomButton
          title="Browse home"
          className="bg-success-500"
          onPress={() => {
            router.replace("/(root)/(tabs)");
            onVisibilityChange?.();
          }}
        />
      </View>
    </ReactNativeModal>
  );
}
