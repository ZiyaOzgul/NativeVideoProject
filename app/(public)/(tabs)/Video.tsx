import VideoPlayerComp from "@/components/VideoPlayer";
import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Orientation from "react-native-orientation-locker";

const Video = () => {
  useEffect(() => {
    Orientation.lockToPortrait();

    return () => {
      Orientation.unlockAllOrientations();
    };
  }, []);
  const testVideoData = require("@/assets/videos/Midra.mp4");
  return (
    <View style={styles.container}>
      <VideoPlayerComp videoSources={testVideoData} />
    </View>
  );
};

export default Video;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
