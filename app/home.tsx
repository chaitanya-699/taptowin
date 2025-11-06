import React from "react";
import { useRouter } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import Icon from "../assets/icon.jpg";
import Gaycircle from "../components/gaycircle";
import { SafeAreaView } from "react-native-safe-area-context";

const home = () => {
const router = useRouter();
  return (
    <SafeAreaView className="flex-1 bg-black">
      <View className="flex flex-1 flex-col justify-start items-center bg-black mt-10">
        {/* Header */}
        <View className="flex flex-row justify-center items-center gap-5 bg-black w-[70%] p-3 rounded-3xl border-2 border-white">
          <Image
            source={Icon}
            className="w-[50px] h-[50px] border-[1px] border-black rounded-full"
          ></Image>
          <Text className="text-3xl font-normal text-white">NiggaWin</Text>
        </View>
        {/* Content */}
        <View className="flex flex-col items-center justify-center mt-7 gap-2 ">
          <Text className="text-5xl font-semibold font m-1 text-white underline">
            F**k
          </Text>
          <Text className="text-6xl font-semibold font m-1 text-white ">🫵</Text>
          <Text className="text-5xl font-semibold font m-1 text-white underline">
            NIGGATRON
          </Text>
        </View>
        <Text className="text-[31px] font-bold text-pink-500 absolute top-[30%] p-20">
          Find out how gay you are today!
        </Text>
        <Text className="absolute top-[40%] text-[15px] font-semibold p-20">
          click on Get startd
        </Text>
        <Gaycircle />

        <View className="absolute top-[82%] border border-white bg-black rounded-3xl">
          <Text
            className="text-4xl p-5 bg-black text-white font-bold rounded-full active:scale-90 "
            onPress={() => router.push("/options" as any)}
          >
            Start Game
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default home;

const styles = StyleSheet.create({});
