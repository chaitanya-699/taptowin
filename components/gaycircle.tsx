import React from "react";
import { Image, View } from "react-native";
import Circle from "../assets/images/circle.png";

const Gaycircle = () => {
  return (
    <View className="absolute top-[54%]">
      <Image className="w-[550px] h-[550px] animate-spin active:scale-90" source={Circle} />
    </View>
  );
};

export default Gaycircle;
