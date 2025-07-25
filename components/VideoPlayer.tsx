import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  BackHandler,
  Dimensions,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Orientation from "react-native-orientation-locker";
import { heightPercentageToDP } from "react-native-responsive-screen";
import Video, {
  OnLoadData,
  OnProgressData,
  VideoRef,
} from "react-native-video";

interface CustomVideoPlayerProps {
  videoSources: { uri: string }[];
}

type PlaybackRate = 0.5 | 0.75 | 1.0 | 1.25 | 1.5 | 2.0;

const CustomVideoPlayer: React.FC<CustomVideoPlayerProps> = ({
  videoSources,
}) => {
  const videoRef = useRef<VideoRef>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(true);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<PlaybackRate>(1.0);
  const [showControls, setShowControls] = useState(true);
  const [lastTapTime, setLastTapTime] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [screenWidth, setScreenWidth] = useState(
    Dimensions.get("window").width
  );
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const sub = Dimensions.addEventListener("change", ({ window }) =>
      setScreenWidth(window.width)
    );
    return () => sub?.remove();
  }, []);

  useEffect(() => {
    const backAction = BackHandler.addEventListener("hardwareBackPress", () => {
      if (isFullscreen) {
        handleExitFullscreen();
        return true;
      }
      return false;
    });
    return () => backAction.remove();
  }, [isFullscreen]);

  useEffect(() => {
    if (showControls) {
      const timer = setTimeout(() => setShowControls(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [showControls]);

  const handleEnterFullscreen = () => {
    setIsFullscreen(true);
    Orientation.lockToLandscape();
    StatusBar.setHidden(true, "slide");
  };

  const handleExitFullscreen = () => {
    setIsFullscreen(false);
    Orientation.lockToPortrait();
    StatusBar.setHidden(false, "slide");
  };

  const onLoad = (data: OnLoadData) => {
    setDuration(data.duration);
    setIsLoading(false);
  };

  const onProgress = (data: OnProgressData) => setCurrentTime(data.currentTime);

  const onLoadStart = () => setIsLoading(true);

  const onError = () => setIsLoading(false);

  const seek = (time: number) => {
    const newTime = Math.max(0, Math.min(time, duration));
    videoRef.current?.seek(newTime);
    setCurrentTime(newTime);
  };

  const seekForward = () => seek(currentTime + 10);
  const seekBackward = () => seek(currentTime - 10);

  const togglePlaybackRate = () => {
    const rates: PlaybackRate[] = [0.5, 0.75, 1.0, 1.25, 1.5, 2.0];
    const next = rates[(rates.indexOf(playbackRate) + 1) % rates.length];
    setPlaybackRate(next);
  };

  const formatTime = (sec: number) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = Math.floor(sec % 60);
    return h > 0
      ? `${h}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`
      : `${m}:${s.toString().padStart(2, "0")}`;
  };

  const handleDoubleTap = (e: { locationX: number }) => {
    const now = Date.now();
    const isDouble = lastTapTime && now - lastTapTime < 300;
    const half = screenWidth / 2;
    if (isDouble) {
      e.locationX > half ? seekForward() : seekBackward();
    } else setShowControls(!showControls);
    setLastTapTime(now);
  };

  const handleNextVideo = () => {
    const next = (index + 1) % videoSources.length;
    setIndex(next);
    resetPlayback();
  };

  const handlePrevVideo = () => {
    const prev = (index - 1 + videoSources.length) % videoSources.length;
    setIndex(prev);
    resetPlayback();
  };

  const resetPlayback = () => {
    setPaused(true);
    setCurrentTime(0);
    setDuration(0);
  };

  return (
    <View style={isFullscreen ? styles.fullscreen : styles.container}>
      <TouchableOpacity
        style={styles.touchable}
        onPress={(e) => handleDoubleTap(e.nativeEvent)}
        activeOpacity={1}
      >
        <Video
          ref={videoRef}
          source={videoSources[index]}
          style={
            isFullscreen
              ? { width: screenWidth, height: Dimensions.get("window").height }
              : { width: screenWidth, height: 200 }
          }
          paused={paused}
          muted={muted}
          rate={playbackRate}
          onLoadStart={onLoadStart}
          onLoad={onLoad}
          onProgress={onProgress}
          onError={onError}
          resizeMode="contain"
        />
        {isLoading && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color="#fff" />
          </View>
        )}
        {showControls && (
          <View style={styles.controls}>
            <View style={styles.topBar}>
              {isFullscreen && (
                <TouchableOpacity
                  onPress={handleExitFullscreen}
                  style={styles.btn}
                >
                  <Text style={styles.text}>✕</Text>
                </TouchableOpacity>
              )}
              <Text style={styles.text}>
                {formatTime(currentTime)} / {formatTime(duration)}
              </Text>
              <View style={styles.rightTop}>
                <TouchableOpacity onPress={handlePrevVideo} style={styles.btn}>
                  <Text style={styles.text}>⏮️</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={handleNextVideo} style={styles.btn}>
                  <Text style={styles.text}>⏭️</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={togglePlaybackRate}
                  style={styles.btn}
                >
                  <Text style={styles.text}>{playbackRate}x</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setMuted(!muted)}
                  style={styles.btn}
                >
                  <Text style={styles.text}>{muted ? "🔇" : "🔊"}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={
                    isFullscreen ? handleExitFullscreen : handleEnterFullscreen
                  }
                  style={styles.btn}
                >
                  <Text style={styles.text}>{isFullscreen ? "⤓" : "⤢"}</Text>
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.centerBar}>
              <TouchableOpacity onPress={seekBackward} style={styles.seekBtn}>
                <Text style={styles.seekText}>⏪</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setPaused(!paused)}
                style={styles.playBtn}
              >
                <Text style={styles.playText}>{paused ? "▶️" : "⏸️"}</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={seekForward} style={styles.seekBtn}>
                <Text style={styles.seekText}>⏩</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              style={styles.progressBarContainer}
              onPress={(e) => {
                const locX = e.nativeEvent.locationX;
                const pos = (locX / (screenWidth - 32)) * 100;
                seek((pos / 100) * duration);
              }}
            >
              <View style={styles.progressBar}>
                <View
                  style={[
                    styles.progress,
                    {
                      width: `${
                        duration > 0 ? (currentTime / duration) * 100 : 0
                      }%`,
                    },
                  ]}
                />
              </View>
            </TouchableOpacity>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default CustomVideoPlayer;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  fullscreen: {
    flex: 1,
    backgroundColor: "#000",
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
  },
  touchable: { flex: 1, justifyContent: "center", alignItems: "center" },
  controls: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "space-between",
    padding: 16,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  btn: { marginLeft: 12, padding: 8 },
  text: { color: "#fff", fontSize: 14, fontWeight: "600" },
  rightTop: { flexDirection: "row", alignItems: "center" },
  centerBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
  },
  playBtn: {
    padding: 16,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 32,
  },
  seekBtn: {
    padding: 12,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 24,
  },
  playText: { fontSize: heightPercentageToDP(4) },
  seekText: { fontSize: heightPercentageToDP(3) },
  progressBarContainer: { paddingVertical: 10 },
  progressBar: {
    height: 4,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 2,
    overflow: "hidden",
  },
  progress: { height: "100%", backgroundColor: "#ff6b6b" },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.8)",
    justifyContent: "center",
    alignItems: "center",
  },
});
