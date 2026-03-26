// components/ScreenWrapper.tsx
import { Platform, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ScreenWrapper({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        flex: 1,
        paddingTop: insets.top,
        paddingBottom: Platform.select({ ios: 90, android: 92 }), // tab bar height + margin
      }}
      className={`${className}`}
    >
      {children}
    </View>
  );
}
