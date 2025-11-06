import React from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
const Options = () => {
  const router = useRouter();
  const colors = [
    { color: "Violet", className: "bg-violet-500" },
    { color: "Indigo", className: "bg-indigo-500" },
    { color: "Blue", className: "bg-blue-500" },
    { color: "Green", className: "bg-green-500" },
    { color: "Yellow", className: "bg-yellow-500" },
    { color: "Orange", className: "bg-orange-500" },
    { color: "Red", className: "bg-red-500" },
  ];

  const [colorSelected, setColorSelected] = React.useState<string | null>(null);
  const [numberSelected, setNumberSelected] = React.useState<number>(0);

  return (
    <SafeAreaView className="flex-1 bg-black">
      <View className="flex-1 flex-col justify-start items-center mt-4 gap-6">
        <Text className="text-3xl font-bold text-pink-600 underline mr-[60px]">
          Instructions will go here
        </Text>

        {/* Instructions */}
        <View className="ml-14">
          <Text className="text-lg font-semibold text-white mb-2">
            1. Select a number between 1 and 10.
          </Text>
          <Text className="text-lg font-semibold text-white mb-2">
            2. Choose a color from below.
          </Text>
          <Text className="text-lg font-semibold text-white mb-2">
            3. Press on Start Tapping to begin.
          </Text>
          <Text className="text-lg font-semibold text-white mb-2">
            4. You can tap only the number of times you selected.
          </Text>
          <Text className="text-lg font-semibold text-white mb-2">
            5. Each tap will change the background color.
          </Text>
          <Text className="text-lg font-semibold text-white mb-2">
            6. If the final color matches your chosen color — 🎉 You Win!
          </Text>
        </View>

        {/* Number selection */}
        <Text className="text-2xl text-white font-semibold underline">
          Choose a number
        </Text>
        <View className="flex flex-row justify-between items-center gap-3">
          <View className="items-center justify-center bg-pink-500 rounded-full border border-blue-400 active:scale-95">
            <Text
              className="text-4xl font-bold text-white p-5 pr-8 pl-8"
              onPress={() => setNumberSelected(Math.max(0, numberSelected - 1))}
            >
              -
            </Text>
          </View>
          <View>
            <Text className="text-6xl font-extrabold text-white w-20  rounded-3xl text-center">
              {numberSelected}
            </Text>
          </View>
          <View className="items-center justify-center bg-pink-500 rounded-full border border-blue-400 active:scale-95">
            <Text
              className="text-4xl font-bold text-white p-5 pr-8 pl-8"
              onPress={() =>
                setNumberSelected(Math.min(10, numberSelected + 1))
              }
            >
              +
            </Text>
          </View>
        </View>

        {/* Color selection */}

        <View className="flex flex-row justify-center items-center">
          <Text className="text-2xl text-pink-400 font-semibold underline">
            Select a color
          </Text>
          <Text className="text-white text-3xl"> = </Text>
          <Text className="min-w-[120px] text-3xl font-semibold text-black p-3 bg-white rounded-2xl text-center">
            { colorSelected || "None" }
          </Text>
        </View>
        <View className="flex w-[90%] justify-center items-center overflow-auto p-1  bg-gray-200 border border-black rounded-2xl ">
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {colors.map((color) => (
              <View
                key={color.color}
                className={` m-1 ${color.className} rounded-2xl flex justify-center items-center`}
              >
                <Text className="text-[20px] font-semibold text-white pr-5 pl-5 pt-5 pb-5 active:scale-95 "
                onPress={() => setColorSelected(color.color)}
                >
                  {color.color}
                </Text>
              </View>
            ))}
          </ScrollView>
        </View>

        <View className="bg-pink-600 rounded-3xl p-4 active:scale-95 mt-4">
          <Text className="text-white text-5xl font-bold p-5"
            onPress={() => {
              router.push({
                pathname: "/startGame",
                params: {
                  color: colorSelected,
                  number: numberSelected,
                },
              });
            }}
          >Start</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Options;
