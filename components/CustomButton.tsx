import { ButtonProps } from "@/types/type";
import { Pressable, Text, View } from "react-native";

const getBgVariantStyle = (variant: ButtonProps["bgVariant"]) => {
  switch (variant) {
    case "secondary":
      return "bg-gray-500";
    case "danger":
      return "bg-red-500";
    case "success":
      return "bg-green-500";
    case "outline":
      return "bg-general-500 border-neutral-300 border";
    default:
      return "bg-[#0286ff]";
  }
};

const getTextVariantStyle = (variant: ButtonProps["textVariant"]) => {
  switch (variant) {
    case "primary":
      return "text-black";
    case "secondary":
      return "text-gray-100";
    case "danger":
      return "text-red-100";
    case "success":
      return "text-green-100";
    default:
      return "text-white";
  }
};

export default function CustomButton({
  title,
  className,
  IconLeft,
  onPress,
  IconRight,
  bgVariant = "primary",
  textVariant = "default",
  loading = false,
  loadingText = "Loading...",
  ...props
}: ButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      className="w-full"
      disabled={loading}
      {...props}
    >
      <View
        className={`p-3.5 w-full rounded-full flex flex-row justify-center items-center ${getBgVariantStyle(bgVariant)} ${className} ${loading ? "bg-slate-400" : ""}`}
      >
        {IconLeft && <IconLeft />}
        <Text
          className={`${getTextVariantStyle(textVariant)} text-lg font-medium`}
        >
          {loading ? loadingText : title}
        </Text>
        {IconRight && <IconRight />}
      </View>
    </Pressable>
  );
}
