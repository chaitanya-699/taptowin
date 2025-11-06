import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { useLocalSearchParams } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
const startGame = () => {
  const { color, number } = useLocalSearchParams<{ color: string; number: string }>()
  const router = useRouter();
  const ranColors = [
    "red",
    "blue",
    "green",
    "yellow",
    "orange",
    "violet",
    "indigo",
  ]
  const [ranColor, setRanColor] = React.useState<string>('black');
  const [taps, setTaps] = React.useState<number>(Number(number) || 0);
  const handlePress = () => {
    const randomIndex = Math.floor(Math.random() * ranColors.length);
    const ranColr = ranColors[randomIndex];
    setRanColor(ranColr);
    setTaps((prev) => Math.max(0, prev - 1));

    if (taps == 0 && ranColor != color.toLowerCase()) {
      alert(`Game Over! Your final color is ${ranColor}. Selected color is ${color}.`);
      router.replace("/home" as any);

    } else if (taps == 0 && ranColor == color.toLowerCase()) {
      alert(`Congratulations! Your final color is ${ranColor}. You win!`);
      router.replace("/home" as any);
    }
  };
  return (
    <SafeAreaView
      className={`flex-1 ${
        ranColor == "black" ? "bg-black" : `bg-${ranColor}-500`
      } justify-center items-center`}
    >
      <Pressable
        className="flex-1 bg-inherit  p-0 m-0 justify-center items-center"
        onPress={() => handlePress()}
      >
        <Text className="text-6xl font-extrabold text-white">
          Taps left: {taps}
        </Text>
        <View className="absolute top-6">
          <Text className=" text-white ">Tap anywhere</Text>
        </View>
        <Text className="absolute top-[80%] text-3xl font-extrabold text-white">
          {ranColor}
        </Text>
      </Pressable>
    </SafeAreaView>
  );
}

export default startGame

const styles = StyleSheet.create({})
