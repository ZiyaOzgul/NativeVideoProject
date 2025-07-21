import VideoPlayerComp from "@/components/VideoPlayer";
import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Orientation from "react-native-orientation-locker";

const Video = () => {
  useEffect(() => {
    // Başlangıçta portrait'e kilitle
    Orientation.lockToPortrait();

    // Cleanup
    return () => {
      Orientation.unlockAllOrientations();
    };
  }, []);
  const testVideoData = require("@/assets/videos/Midra.mp4");
  return (
    <View style={styles.container}>
      <VideoPlayerComp videoSource={testVideoData} />
    </View>
  );
};

export default Video;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
