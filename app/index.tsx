import { Redirect } from "expo-router";

import { useAuth, useSession, useUser } from "@clerk/expo";

export default function HomePage() {
  const { user } = useUser();
  const { isSignedIn, isLoaded } = useAuth();

  // If your user isn't appearing as signed in,
  // it's possible they have session tasks to complete.
  // Learn more: https://clerk.com/docs/guides/configure/session-tasks
  const { session } = useSession();

  console.log("user", user);
  console.log("session", session);
  console.log("isSignedIn", isSignedIn);

  if (isSignedIn || (user && user.emailAddresses)) {
    return <Redirect href={"/(root)/(tabs)"} />;
  }

  // return <Redirect href={"/(auth)/welcome"} />;
  return <Redirect href={"/(root)/(tabs)"} />;
}
