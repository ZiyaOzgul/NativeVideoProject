// components/CustomVideoPlayer.tsx
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  BackHandler,
  Dimensions,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Orientation from "react-native-orientation-locker";
import { heightPercentageToDP } from "react-native-responsive-screen";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Video, {
  OnLoadData,
  OnProgressData,
  VideoRef,
} from "react-native-video";

interface CustomVideoPlayerProps {
  videoSources: { uri: string }[];
}

type PlaybackRate = 0.5 | 0.75 | 1.0 | 1.25 | 1.5 | 2.0;

export default function CustomVideoPlayer({
  videoSources,
}: CustomVideoPlayerProps) {
  const videoRef = useRef<VideoRef>(null);
  const insets = useSafeAreaInsets();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(true);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [rate, setRate] = useState<PlaybackRate>(1.0);
  const [showControls, setShowControls] = useState(true);
  const [lastTap, setLastTap] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [videoSize, setVideoSize] = useState({
    width: Dimensions.get("window").width,
    height: 200,
  });

  useEffect(() => {
    const onChange = ({ window }: any) => {
      const height = isFullscreen ? window.height : 200;
      setVideoSize({ width: window.width, height });
    };
    const listener = Dimensions.addEventListener("change", onChange);
    return () => listener.remove();
  }, [isFullscreen]);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        if (isFullscreen) {
          exitFullscreen();
          return true;
        }
        return false;
      }
    );
    return () => backHandler.remove();
  }, [isFullscreen]);

  useEffect(() => {
    if (showControls) {
      const t = setTimeout(() => setShowControls(false), 3000);
      return () => clearTimeout(t);
    }
  }, [showControls]);

  const onLoad = (data: OnLoadData) => {
    setDuration(data.duration);
    setIsLoading(false);
  };
  const onProgress = (data: OnProgressData) => setCurrentTime(data.currentTime);
  const onLoadStart = () => setIsLoading(true);
  const onError = () => setIsLoading(false);

  const togglePlay = () => {
    setPaused((p) => !p);
    setShowControls(true);
  };
  const toggleMute = () => setMuted((m) => !m);
  const toggleRate = () => {
    const rates: PlaybackRate[] = [0.5, 0.75, 1.0, 1.25, 1.5, 2.0];
    const next = rates[(rates.indexOf(rate) + 1) % rates.length];
    setRate(next);
  };

  const seek = (t: number) => {
    const tm = Math.max(0, Math.min(t, duration));
    videoRef.current?.seek(tm);
    setCurrentTime(tm);
  };
  const seekForward = () => seek(currentTime + 10);
  const seekBackward = () => seek(currentTime - 10);

  const handleTap = (evt: any) => {
    const now = Date.now();
    if (lastTap && now - lastTap < 300) {
      const x = evt.nativeEvent.locationX;
      const half = videoSize.width / 2;
      x > half ? seekForward() : seekBackward();
    } else {
      setShowControls(true);
    }
    setLastTap(now);
  };

  const enterFullscreen = () => {
    setIsFullscreen(true);
    Orientation.lockToLandscape();
    StatusBar.setHidden(true);
  };
  const exitFullscreen = () => {
    setIsFullscreen(false);
    Orientation.lockToPortrait();
    StatusBar.setHidden(false);
  };

  const handleFullscreen = () =>
    isFullscreen ? exitFullscreen() : enterFullscreen();

  const nextVideo = () => {
    setIndex((i) => (i + 1) % videoSources.length);
    setPaused(true);
    setCurrentTime(0);
    setDuration(0);
    setRate(1.0);
  };
  const prevVideo = () => {
    setIndex((i) => (i - 1 + videoSources.length) % videoSources.length);
    setPaused(true);
    setCurrentTime(0);
    setDuration(0);
    setRate(1.0);
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60)
      .toString()
      .padStart(2, "0");
    return `${m}:${sec}`;
  };

  return (
    <View style={[styles.wrapper, isFullscreen && { paddingTop: insets.top }]}>
      <Pressable style={{ flex: 1 }} onPress={handleTap}>
        <Video
          ref={videoRef}
          source={
            typeof videoSources[index].uri === "string"
              ? { uri: videoSources[index].uri }
              : videoSources[index].uri
          }
          style={{ width: videoSize.width, height: videoSize.height }}
          paused={paused}
          muted={muted}
          rate={rate}
          resizeMode="contain"
          onLoadStart={onLoadStart}
          onLoad={onLoad}
          onProgress={onProgress}
          onError={onError}
        />

        {isLoading && (
          <View style={styles.loading}>
            <ActivityIndicator size="large" color="#fff" />
          </View>
        )}
        {showControls && (
          <View
            style={[
              styles.controls,
              isFullscreen && {
                padding: 16,
                zIndex: 999,
                position: "absolute",
              },
            ]}
          >
            <View style={styles.topBar}>
              {isFullscreen && (
                <TouchableOpacity onPress={exitFullscreen} style={styles.btn}>
                  <Text style={styles.icon}>✕</Text>
                </TouchableOpacity>
              )}
              <Text style={styles.time}>
                {formatTime(currentTime)} / {formatTime(duration)}
              </Text>
              <View style={styles.topRight}>
                <TouchableOpacity onPress={prevVideo} style={styles.btn}>
                  <Text style={styles.icon}>⏮️</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={nextVideo} style={styles.btn}>
                  <Text style={styles.icon}>⏭️</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={toggleRate} style={styles.btn}>
                  <Text style={styles.icon}>{rate}x</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={toggleMute} style={styles.btn}>
                  <Text style={styles.icon}>{muted ? "🔇" : "🔊"}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={handleFullscreen} style={styles.btn}>
                  <Text style={styles.icon}>{isFullscreen ? "⤓" : "⤢"}</Text>
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.middleBar}>
              <TouchableOpacity onPress={seekBackward} style={styles.seek}>
                <Text style={styles.icon}>⏪</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={togglePlay} style={styles.play}>
                <Text style={styles.icon}>{paused ? "▶️" : "⏸️"}</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={seekForward} style={styles.seek}>
                <Text style={styles.icon}>⏩</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              style={styles.progressWrapper}
              onPress={(e) => {
                const pos = e.nativeEvent.locationX / videoSize.width;
                seek(pos * duration);
              }}
            >
              <View style={styles.progressBar}>
                <View
                  style={[
                    styles.progressFill,
                    { width: `${(currentTime / duration) * 100}%` },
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
  wrapper: { flex: 1, backgroundColor: "#000" },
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
  btn: { padding: 8 },
  icon: { color: "#fff", fontSize: heightPercentageToDP(3) },
  time: { color: "#fff", fontSize: heightPercentageToDP(2) },
  topRight: { flexDirection: "row", alignItems: "center" },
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
  progressWrapper: { paddingVertical: 10 },
  progressBar: {
    height: 4,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: { height: "100%", backgroundColor: "#ff6b6b" },
});
