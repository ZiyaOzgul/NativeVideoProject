import CharacterViewProv from "@/components/characterViewProv";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from "react-native-responsive-screen";
const Character = () => {
  const { characterId } = useLocalSearchParams();

  const router = useRouter();

  if (characterId === undefined) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => router.push("/")}
        style={styles.backContainer}
      >
        <AntDesign name="left" size={24} color="#ff6b35" />
      </TouchableOpacity>
      <CharacterViewProv page={characterId} />
    </View>
  );
};

export default Character;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
  },

  backContainer: {
    backgroundColor: "rgba(255,107,53,0.1)",
    borderWidth: 2,
    borderColor: "#ff6b35",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
    width: widthPercentageToDP(20),
    position: "absolute",
    top: heightPercentageToDP(2),
    left: widthPercentageToDP(2),
    zIndex: 10,
  },
  backText: {
    color: "#ff6b35",
    fontSize: 14,
    textDecorationLine: "none",
  },
});
