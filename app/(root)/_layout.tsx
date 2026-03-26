import { useColorScheme } from "@/hooks/use-color-scheme";
import { Stack } from "expo-router";

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <Stack>
      <Stack.Screen
        name="(tabs)"
        options={{
          headerShown: false,
          headerTitle: "",
        }}
      />
      <Stack.Screen
        name="find-ride"
        options={{ headerShown: false, headerTitle: "Find ride" }}
      />
      <Stack.Screen name="confirm-ride" options={{ headerShown: false }} />
      <Stack.Screen name="book-ride" options={{ headerShown: false }} />
      {/* <Stack.Screen name="book-ride" options={{ headerShown: false }} /> */}
      {/* <Stack.Screen
        name="modal"
        options={{ presentation: "modal", title: "Modal" }}
      /> */}
    </Stack>
  );
}
