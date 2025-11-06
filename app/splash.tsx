import { router } from "expo-router";
import { useEffect } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import Icon from "../assets/icon.jpg";
const Splash = () => {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/home" as any);
    }, 2000);

    return () => clearTimeout(timer);
  });
  return (
    <View className="flex flex-1 flex-row justify-center items-center max-h-fit bg-black">
      <View className="flex flex-col justify-center items-center bg-black gap-2">
        <Image
          source={Icon}
          className="w-[150px] h-[150px] border-[1px] border-black rounded-full"
        ></Image>
        <Text className="text-4xl font-semibold text-white ml-5">
          NiggaWin
        </Text>
      </View>
    </View>
  );
};

export default Splash;

const styles = StyleSheet.create({});
