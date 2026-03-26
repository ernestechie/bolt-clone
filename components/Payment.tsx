import { useUser } from "@clerk/expo";
import { useStripe } from "@stripe/stripe-react-native";
import { useState } from "react";
import { Alert, View } from "react-native";
import CustomButton from "./CustomButton";

interface PaymentProps {}

const publishableKey = process.env.EXPO_PUBLIC_STRIPE_PUPLISHABLE_KEY!;

export default function Payment({}: PaymentProps) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const { user } = useUser();

  const { initPaymentSheet, presentPaymentSheet } = useStripe();

  const fetchPaymentSheetParams = async () => {
    try {
      const serverUrl = process.env.EXPO_PUBLIC_SERVER_URL;

      // const response = await fetch(`${serverUrl}/(api)/payment-sheet`, {
      const response = await fetch("/(api)/payment-sheet", {
        method: "post",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        console.log("response", response);
        return;
      }

      const text = await response.text();
      console.log("Raw:", text); // ← verify it's JSON not HTML

      const data = JSON.parse(text);
      console.log("Data:", data);

      // const data = await response.json();

      // console.log("data", data);
      // const { paymentIntent, ephemeralKey, customer } = await response.json();

      return {
        paymentIntent: null,
        ephemeralKey: null,
        customer: null,
      };
    } catch (error) {
      console.error("fetchPaymentSheetParams_error", error);
      return null;
    }
  };

  // Handle initializing payment intent
  const initializePaymentSheet = async () => {
    try {
      setLoading(true);

      const paymentIntentData = await fetchPaymentSheetParams();

      if (!paymentIntentData) return;

      let userFullName = "";
      if (!user?.firstName && !user?.lastName) {
        userFullName = user?.emailAddresses?.[0]?.emailAddress || "";
      } else {
        userFullName = `${user.firstName} ${user.lastName}`;
      }

      const { error } = await initPaymentSheet({
        merchantDisplayName: "Uber Clone",
        customerId: paymentIntentData?.customer,
        customerEphemeralKeySecret: paymentIntentData?.ephemeralKey,
        paymentIntentClientSecret: paymentIntentData?.paymentIntent,
        // Set `allowsDelayedPaymentMethods` to true if your business can handle payment
        //methods that complete payment after a delay, like SEPA Debit and Sofort.
        allowsDelayedPaymentMethods: true,
        defaultBillingDetails: {
          name: userFullName,
        },
      });
      // if (!error) {
      //   setLoading(true);
      // }
    } catch (err) {
      console.error("err", err);
    } finally {
      setLoading(false);
    }
  };

  // Open the payment sheet modal
  const openPaymentSheet = async () => {
    await initializePaymentSheet();
    const { error } = await presentPaymentSheet();

    if (error) {
      Alert.alert(`Error code: ${error.code}`, error.message);
    } else {
      setSuccess(true);
      Alert.alert("Success", "Your order is confirmed!");
    }
  };

  return (
    <View>
      <CustomButton
        title="Confirm Ride"
        className="my-10"
        onPress={openPaymentSheet}
        loading={loading}
      />
    </View>
  );
}
