import ScreenWrapper from "@/components/Layout/ScreenWrapper";
import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function HistoryPage() {
  const insets = useSafeAreaInsets();

  return (
    <ScreenWrapper>
      <View>
        <Text>HistoryPage</Text>
      </View>
    </ScreenWrapper>
  );
}
