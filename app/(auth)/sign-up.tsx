import CustomButton from "@/components/CustomButton";
import InputField from "@/components/InputField";
import SuccessModal from "@/components/Shared/SuccessModal";
import { icons, images } from "@/constants";
import { fetchAPI } from "@/lib/fetch";
import { AuthStep } from "@/types";

import { useAuth, useSignUp } from "@clerk/expo";
import { Link, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";

import { ReactNativeModal } from "react-native-modal";

export default function SignUp() {
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false);

  const [authStep, setAuthStep] = useState<AuthStep>(AuthStep.enter_email);
  const [verificationSuccess, setVerificationSuccess] = useState(false);

  const [formData, setFormData] = useState({
    code: "",
    email: "",
    password: "",
    lastName: "",
    firstName: "",
  });

  const { email, firstName, lastName, password, code } = formData;

  const { signUp, errors, fetchStatus } = useSignUp();
  const { isSignedIn } = useAuth();

  // Handle signup
  const onSignupPress = useCallback(async () => {
    try {
      setIsLoading(true);

      const { error } = await signUp.password({
        emailAddress: email,
        password,
        lastName,
        firstName,
      });

      if (error) {
        Alert.alert("Error", error.toString());
        return;
      }

      // Proceed to verification step of no Error
      if (!error) {
        await signUp.verifications.sendEmailCode();
        setAuthStep(AuthStep.enter_otp);
      }
    } catch (err) {
      console.error(JSON.stringify(err, null, 2));
    } finally {
      setIsLoading(false);
    }
  }, [email, firstName, lastName, password, signUp]);

  // Handle OTP verification
  const handleVerify = useCallback(async () => {
    try {
      setIsLoading(true);

      await signUp.verifications.verifyEmailCode({
        code,
      });

      if (signUp.status === "complete") {
        // Get user details
        const userData = await fetchAPI("/(api)/user", {
          method: "post",
          body: JSON.stringify({
            firstName,
            lastName,
            email,
            clerkId: signUp.createdUserId,
          }),
        });

        console.log("userData", userData);

        setAuthStep(AuthStep.enter_email);
        setTimeout(
          () => {
            setVerificationSuccess(true);
          },
          Platform.OS === "ios" ? 500 : 0,
        );

        await signUp.finalize({
          // Redirect the user to the home page after signing up
          navigate: ({ session, decorateUrl }) => {
            if (session?.currentTask) {
              // Handle pending session tasks
              // See https://clerk.com/docs/guides/development/custom-flows/authentication/session-tasks
              console.log(session?.currentTask);
              return;
            }

            const url = decorateUrl("/");
            // if (url.startsWith("http")) {
            //   window.location.href = url;
            // } else {
            //   router.push(url as Href);
            // }
            console.log("url", url);
          },
        });
      } else {
        // Check why the sign-up is not complete
        Alert.alert("Error", `Sign-up attempt not complete: ${signUp.status}`);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [code, signUp, email, firstName, lastName]);

  // When signup is completed, or we are already signed in.
  // if (signUp.status === "complete" || isSignedIn) {
  //   return null;
  // }

  return (
    <View className="flex-1 bg-white">
      <View className="flex-1 bg-white">
        <View className="relative w-full h-64">
          <Image source={images.signUpCar} className="z-0 w-full h-64" />
          <Text className="text-2xl text-black font-JakartaSemiBold bottom-5 left-5">
            {authStep === AuthStep.enter_email && "Create Your Account"}
            {authStep === AuthStep.enter_otp && "Account Verification"}
          </Text>
        </View>
        {/* Signup with email and password */}
        {authStep === AuthStep.enter_email && (
          <KeyboardAvoidingView
            style={{
              flex: 1,
            }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            keyboardVerticalOffset={16}
          >
            <ScrollView className="p-5 flex-1">
              <InputField
                label="First name"
                placeholder="Enter first name"
                value={firstName}
                icon={icons.person}
                onChangeText={(val) =>
                  setFormData((prev) => ({ ...prev, firstName: val }))
                }
              />
              <InputField
                label="Last name"
                placeholder="Enter last name"
                value={lastName}
                icon={icons.person}
                onChangeText={(val) =>
                  setFormData((prev) => ({ ...prev, lastName: val }))
                }
              />
              <InputField
                label="Email"
                placeholder="Enter email"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                icon={icons.email}
                onChangeText={(val) =>
                  setFormData((prev) => ({ ...prev, email: val }))
                }
              />
              <InputField
                label="Password"
                placeholder="Enter password"
                value={password}
                secureTextEntry={true}
                icon={icons.lock}
                onChangeText={(val) =>
                  setFormData((prev) => ({ ...prev, password: val }))
                }
              />
              <CustomButton
                title="Sign Up"
                className="mt-6"
                loading={isLoading}
                onPress={onSignupPress}
              />

              {/* <OAuth /> */}
              <Link
                href="/sign-in"
                className="text-lg text-center text-general-200 mt-8"
              >
                <Text>Already have an account? </Text>
                <Text className="text-primary-500">Log In</Text>
              </Link>
            </ScrollView>
          </KeyboardAvoidingView>
        )}

        {/* Verify details with OTP */}
        {/* Verification modal */}
        <ReactNativeModal isVisible={authStep === AuthStep.enter_otp}>
          <View className="bg-white p-8 rounded-2xl min-h-80">
            <Text className="text-3xl font-JakartaBold mb-2">Verification</Text>
            <Text className="text-base font-Jakarta mb-6">
              We&apos;ve sent a verification code to{" "}
              <Text className="font-JakartaMedium">{formData.email}</Text>
            </Text>
            <View>
              <InputField
                label="Enter OTP"
                placeholder="123456"
                value={code}
                keyboardType="numeric"
                icon={icons.lock}
                onChangeText={(val) =>
                  setFormData((prev) => ({ ...prev, code: val }))
                }
              />

              <CustomButton
                title="Verify"
                className="mt-6 bg-success-500"
                loading={isLoading}
                onPress={handleVerify}
              />
            </View>
          </View>
        </ReactNativeModal>

        {/* Verification success modal */}
        <SuccessModal
          isVisible={verificationSuccess}
          onVisibilityChange={() => setVerificationSuccess(false)}
        />
      </View>
    </View>
  );
}
