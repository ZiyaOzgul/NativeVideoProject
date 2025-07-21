import React, { useEffect, useRef, useState } from "react";
import {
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
  videoSource: { uri: string };
}

type PlaybackRate = 0.5 | 1.0 | 1.25 | 1.5 | 2.0;

const CustomVideoPlayer: React.FC<CustomVideoPlayerProps> = ({
  videoSource,
}) => {
  const videoRef = useRef<VideoRef>(null);
  const [paused, setPaused] = useState<boolean>(true);
  const [muted, setMuted] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [playbackRate, setPlaybackRate] = useState<PlaybackRate>(1.0);
  const [showControls, setShowControls] = useState<boolean>(true);
  const [lastTapTime, setLastTapTime] = useState<number>(0);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [screenWidth, setScreenWidth] = useState<number>(
    Dimensions.get("window").width
  );

  useEffect(() => {
    const sub = Dimensions.addEventListener("change", ({ window }) => {
      setScreenWidth(window.width);
    });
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
    const timer = setTimeout(() => setShowControls(false), 3000);
    return () => clearTimeout(timer);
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
  };

  const onProgress = (data: OnProgressData) => {
    setCurrentTime(data.currentTime);
  };

  const seekForward = () => {
    const newTime = Math.min(currentTime + 10, duration);
    videoRef.current?.seek(newTime);
    setCurrentTime(newTime);
  };

  const seekBackward = () => {
    const newTime = Math.max(currentTime - 10, 0);
    videoRef.current?.seek(newTime);
    setCurrentTime(newTime);
  };

  const togglePlaybackRate = () => {
    const rates: PlaybackRate[] = [0.5, 1.0, 1.25, 1.5, 2.0];
    const idx = rates.indexOf(playbackRate);
    const next = rates[(idx + 1) % rates.length];
    setPlaybackRate(next);
  };

  const formatTime = (sec: number): string => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  // Yeni çift dokunma fonksiyonu
  const handleDoubleTap = (e: { locationX: number }) => {
    const now = Date.now();
    const DOUBLE_PRESS_DELAY = 300;
    const isDoubleTap = lastTapTime && now - lastTapTime < DOUBLE_PRESS_DELAY;
    const halfWidth = screenWidth / 2;

    if (isDoubleTap) {
      // Sağ yarıda mı çift tıklandı?
      if (e.locationX > halfWidth) {
        seekForward();
      } else {
        seekBackward();
      }
    } else {
      // Tek tıkta kontrolleri göster/gizle
      setShowControls(!showControls);
    }

    setLastTapTime(now);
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
          source={videoSource}
          style={
            isFullscreen
              ? { width: screenWidth, height: Dimensions.get("window").height }
              : { width: screenWidth, height: 200 }
          }
          paused={paused}
          muted={muted}
          rate={playbackRate}
          onLoad={onLoad}
          onProgress={onProgress}
          resizeMode="contain"
        />

        {showControls && (
          <View style={styles.controls}>
            <View style={styles.topBar}>
              {isFullscreen && (
                <TouchableOpacity
                  onPress={handleExitFullscreen}
                  style={styles.backBtn}
                >
                  <Text style={styles.text}>✕</Text>
                </TouchableOpacity>
              )}
              <Text style={styles.text}>
                {formatTime(currentTime)} / {formatTime(duration)}
              </Text>
              <View style={styles.rightTop}>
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
              <TouchableOpacity
                onPress={() => setPaused(!paused)}
                style={styles.playBtn}
              >
                <Text style={styles.playText}>{paused ? "▶️" : "⏸️"}</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progress,
                  { width: `${(currentTime / duration) * 100}%` },
                ]}
              />
            </View>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
};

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
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "space-between",
    padding: 16,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backBtn: { padding: 8 },
  rightTop: { flexDirection: "row", alignItems: "center" },
  btn: { marginLeft: 12, padding: 8 },
  text: { color: "#fff", fontSize: 14 },
  centerBar: { alignItems: "center" },
  playBtn: {
    padding: 16,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 32,
  },
  playText: { fontSize: heightPercentageToDP(4) },
  progressBar: {
    height: 4,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 2,
    overflow: "hidden",
  },
  progress: { height: "100%", backgroundColor: "#ff6b6b" },
});

export default CustomVideoPlayer;
