import CustomButton from "@/components/CustomButton";
import InputField from "@/components/InputField";
import OAuth from "@/components/OAuth";
import SuccessModal from "@/components/Shared/SuccessModal";
import { icons, images } from "@/constants";
import { AuthStep } from "@/types";

import { useSignIn } from "@clerk/expo";
import { Href, Link, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Alert, Image, Platform, Text, View } from "react-native";
import ReactNativeModal from "react-native-modal";

export default function SignIn() {
  const router = useRouter();

  const { signIn } = useSignIn();

  const [formData, setFormData] = useState({
    code: "",
    email: "",
    password: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  const [authStep, setAuthStep] = useState<AuthStep>(AuthStep.enter_email);
  const [verificationSuccess, setVerificationSuccess] = useState(false);

  const { email, password, code } = formData;

  // Handle sign in
  const onSigninPress = useCallback(async () => {
    console.log("formData", formData);

    try {
      setIsLoading(true);

      const { error } = await signIn.password({
        emailAddress: email,
        password,
      });

      if (error) {
        Alert.alert("Error", error.toString());
        return;
      }

      console.log("signIn", signIn);

      if (signIn.status === "complete") {
        await signIn.finalize({
          navigate: ({ session, decorateUrl }) => {
            if (session?.currentTask) {
              // Handle pending session tasks
              // See https://clerk.com/docs/guides/development/custom-flows/authentication/session-tasks
              console.log(session?.currentTask);
              return;
            }

            const url = decorateUrl("/");
            if (url.startsWith("http")) {
              window.location.href = url;
            } else {
              router.replace(url as Href);
            }
          },
        });
      } else if (
        signIn.status === "needs_second_factor" ||
        signIn.status === "needs_client_trust"
      ) {
        // Handle second factor or client trust verification
        // For other second factor strategies,
        // see https://clerk.com/docs/guides/development/custom-flows/authentication/multi-factor-authentication
        // see https://clerk.com/docs/guides/development/custom-flows/authentication/client-trust

        // If we need to verify our email
        const emailCodeFactor = signIn.supportedSecondFactors.find(
          (factor) => factor.strategy === "email_code",
        );

        if (emailCodeFactor) {
          await signIn.mfa.sendEmailCode();
          setAuthStep(AuthStep.enter_otp);
        }
      } else {
        // Check why the sign-in is not complete
        console.error("Sign-in attempt not complete:", signIn);
      }
    } catch (err: any) {
      Alert.alert("Error", err.toString());
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [email, formData, password, router, signIn]);

  // Handle OTP verification
  const handleVerify = useCallback(async () => {
    try {
      setIsLoading(true);

      await signIn.mfa.verifyEmailCode({ code });

      if (signIn.status === "complete") {
        setAuthStep(AuthStep.enter_email);
        setTimeout(
          () => {
            setVerificationSuccess(true);
          },
          Platform.OS === "ios" ? 500 : 0,
        );

        await signIn.finalize({
          navigate: ({ session, decorateUrl }) => {
            if (session?.currentTask) {
              // Handle pending session tasks
              // See https://clerk.com/docs/guides/development/custom-flows/authentication/session-tasks
              console.log(session?.currentTask);
              return;
            }

            // const url = decorateUrl("/");
            // if (url.startsWith("http")) {
            //   window.location.href = url;
            // } else {
            //   router.replace(url as Href);
            // }
          },
        });
      } else {
        // Check why the sign-in is not complete
        console.error("Sign-in attempt not complete:", signIn);
      }
    } catch (err: any) {
      console.error(err);
      Alert.alert("Error", err.toString());
    } finally {
      setIsLoading(false);
    }
  }, [code, signIn]);

  return (
    <View className="flex-1 bg-white">
      <View className="flex-1 bg-white">
        <View className="relative w-full h-64">
          <Image source={images.signUpCar} className="z-0 w-full h-64" />
          <Text className="text-2xl text-black font-JakartaSemiBold bottom-5 left-5">
            Login Your Account
          </Text>
        </View>

        <View className="p-5">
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
            title="Sign In"
            className="mt-6"
            onPress={onSigninPress}
            loading={isLoading}
          />

          {/* OAuth */}
          <OAuth />

          <Link
            href="/sign-up"
            className="text-lg text-center text-general-200 mt-10"
          >
            <Text>Don&apos;t have an account? </Text>
            <Text className="text-primary-500">Sign Up</Text>
          </Link>
        </View>
      </View>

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
  );
}
