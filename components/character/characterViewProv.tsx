import { generateCharacterDetailsHTML } from "@/assets/html/characters/characterRenderPage";
import { useAppSelector } from "@/redux/hooks";
import React, { useState } from "react";
import { Text, View } from "react-native";
import { WebView } from "react-native-webview";
import { handleMessage } from "./characterViewLogic";

export function CharacterViewProv() {
  const [useRemote, setUseRemote] = useState(false);
  const characterId = useAppSelector((state) => state.video.selectedCharacter);
  if (characterId == undefined) {
    return (
      <View>
        <Text>Loading...</Text>
      </View>
    );
  }
  const renderHtmlToChar = generateCharacterDetailsHTML(characterId);

  const handleError = () => {
    setUseRemote(true);
  };
  return (
    <WebView
      originWhitelist={["*"]}
      source={{ html: renderHtmlToChar }}
      onError={handleError}
      onHttpError={(syntheticEvent) => {
        const { nativeEvent } = syntheticEvent;
        console.log("WebView er: ", nativeEvent);
      }}
      onLoadEnd={(syntheticEvent) => {
        const { nativeEvent } = syntheticEvent;
        console.log("WebView loaded: ", nativeEvent.url);
      }}
      onMessage={handleMessage}
      style={{ flex: 1 }}
    />
  );
}
export default CharacterViewProv;
