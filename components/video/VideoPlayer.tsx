import React from "react";
import {
  ActivityIndicator,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { heightPercentageToDP } from "react-native-responsive-screen";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Video from "react-native-video";
import { useVideoPlayer } from "./videoLogic";

interface CustomVideoPlayerProps {
  videoSources: { uri: string }[];
}

export default function CustomVideoPlayer({
  videoSources,
}: CustomVideoPlayerProps) {
  const insets = useSafeAreaInsets();
  const { videoRef, state, handlers, utils } = useVideoPlayer(
    videoSources.length
  );

  const currentVideoSource = videoSources[state.index];

  const getVideoSource = () => {
    return typeof currentVideoSource.uri === "string"
      ? { uri: currentVideoSource.uri }
      : currentVideoSource.uri;
  };

  const getControlsStyle = () => {
    const baseStyle = styles.controls;
    if (state.isFullscreen) {
      return [
        baseStyle,
        {
          padding: 16,
          zIndex: 999,
          position: "absolute" as const,
        },
      ];
    }
    return baseStyle;
  };

  React.useEffect(() => {
    StatusBar.setHidden(state.isFullscreen);
  }, [state.isFullscreen]);

  return (
    <View
      style={[styles.wrapper, state.isFullscreen && { paddingTop: insets.top }]}
    >
      <Pressable style={{ flex: 1 }} onPress={handlers.handleTap}>
        <Video
          ref={videoRef}
          source={getVideoSource()}
          style={{
            width: state.videoSize.width,
            height: state.videoSize.height,
          }}
          paused={state.paused}
          muted={state.muted}
          rate={state.rate}
          resizeMode="contain"
          onLoadStart={handlers.onLoadStart}
          onLoad={handlers.onLoad}
          onProgress={handlers.onProgress}
          onError={handlers.onError}
        />

        {state.isLoading && (
          <View style={styles.loading}>
            <ActivityIndicator size="large" color="#fff" />
          </View>
        )}

        {state.showControls && (
          <View style={getControlsStyle()}>
            <View style={styles.topBar}>
              {state.isFullscreen && (
                <TouchableOpacity
                  onPress={handlers.toggleFullscreen}
                  style={styles.btn}
                >
                  <Text style={styles.icon}>✕</Text>
                </TouchableOpacity>
              )}
              <Text style={styles.time}>
                {utils.formatTime(state.currentTime)} /{" "}
                {utils.formatTime(state.duration)}
              </Text>
              <View style={styles.topRight}>
                <TouchableOpacity
                  onPress={handlers.prevVideo}
                  style={styles.btn}
                >
                  <Text style={styles.icon}>⏮️</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={handlers.nextVideo}
                  style={styles.btn}
                >
                  <Text style={styles.icon}>⏭️</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={handlers.toggleRate}
                  style={styles.btn}
                >
                  <Text style={styles.icon}>{state.rate}x</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={handlers.toggleMute}
                  style={styles.btn}
                >
                  <Text style={styles.icon}>{state.muted ? "🔇" : "🔊"}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={handlers.toggleFullscreen}
                  style={styles.btn}
                >
                  <Text style={styles.icon}>
                    {state.isFullscreen ? "⤓" : "⤢"}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.middleBar}>
              <TouchableOpacity
                onPress={handlers.seekBackward}
                style={styles.seek}
              >
                <Text style={styles.icon}>⏪</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handlers.togglePlay}
                style={styles.play}
              >
                <Text style={styles.icon}>{state.paused ? "▶️" : "⏸️"}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handlers.seekForward}
                style={styles.seek}
              >
                <Text style={styles.icon}>⏩</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.progressWrapper}
              onPress={handlers.handleProgressPress}
            >
              <View style={styles.progressBar}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${
                        (state.currentTime / state.duration) * 100 || 0
                      }%`,
                    },
                  ]}
                />
              </View>
            </TouchableOpacity>
          </View>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: "#000",
  },
  loading: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
  },
  controls: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "space-between",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  btn: {
    padding: 8,
  },
  icon: {
    color: "#fff",
    fontSize: heightPercentageToDP(3),
  },
  time: {
    color: "#fff",
    fontSize: heightPercentageToDP(2),
  },
  topRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  middleBar: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
  },
  play: {
    padding: 16,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 32,
  },
  seek: {
    padding: 12,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 24,
  },
  progressWrapper: {
    paddingVertical: 10,
  },
  progressBar: {
    height: 4,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#ff6b6b",
  },
});
