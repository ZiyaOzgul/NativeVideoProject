import CharacterViewProv from "@/components/character/characterViewProv";
import { useAppSelector } from "@/redux/hooks";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from "react-native-responsive-screen";
const Character = () => {
  const router = useRouter();

  const characterId = useAppSelector((state) => state.video.selectedCharacter);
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
        style={
          characterId == "midra"
            ? styles.backContainerMidra
            : styles.backContainerNormal
        }
      >
        <AntDesign
          name="left"
          size={24}
          color={characterId == "midra" ? "#ff6b35" : "#d4af37"}
        />
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => {
          router.push({
            pathname: "/(public)/(tabs)/Video",
            params: {
              characterId: characterId,
            },
          });
        }}
        style={
          characterId == "midra"
            ? styles.videoContainerMidra
            : styles.videoContainerNormal
        }
      >
        <AntDesign
          name="videocamera"
          size={24}
          color={characterId == "midra" ? "#ff6b35" : "#d4af37"}
        />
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

  backContainerMidra: {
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
  backContainerNormal: {
    backgroundColor: "rgba(212,175,55,0.1)",
    borderWidth: 2,
    borderColor: "#d4af37",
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
  videoContainerMidra: {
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
    right: widthPercentageToDP(2),
    zIndex: 10,
  },
  videoContainerNormal: {
    backgroundColor: "rgba(212,175,55,0.1)",
    borderWidth: 2,
    borderColor: "#d4af37",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
    width: widthPercentageToDP(20),
    position: "absolute",
    top: heightPercentageToDP(2),
    right: widthPercentageToDP(2),
    zIndex: 10,
  },
  backText: {
    color: "#ff6b35",
    fontSize: 14,
    textDecorationLine: "none",
  },
});
