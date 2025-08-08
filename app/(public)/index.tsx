import { indexHtmlPage } from "@/assets/html/base";
import { useAppDispatch } from "@/redux/hooks";
import { setSelectedCharacter } from "@/redux/videoSlicer";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";
import WebView from "react-native-webview";

const index = () => {
  const indexData = indexHtmlPage;

  const router = useRouter();
  const dispatch = useAppDispatch();
  const handleMessage = (event: any) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);
      if (data.type === "navigate") {
        const characterId = data.character;
        switch (characterId) {
          default:
            dispatch(setSelectedCharacter(characterId));
            router.push({
              pathname: "/(public)/(tabs)/Character",
              params: {
                characterId: characterId,
              },
            });
        }
      }
    } catch (error) {
      console.error("Message parsing error:", error);
    }
  };

  return (
    <View style={styles.container}>
      <WebView
        source={{ html: indexData }}
        style={styles.webView}
        onMessage={handleMessage}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        scalesPageToFit={true}
        showsVerticalScrollIndicator={true}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  webView: {
    flex: 1,
  },
});

export default index;
