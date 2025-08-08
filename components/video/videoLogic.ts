import { useEffect, useRef, useState } from "react";
import { BackHandler, Dimensions } from "react-native";
import Orientation from "react-native-orientation-locker";
import { OnLoadData, OnProgressData, VideoRef } from "react-native-video";

export type PlaybackRate = 0.5 | 0.75 | 1.0 | 1.25 | 1.5 | 2.0;

export interface VideoState {
  index: number;
  paused: boolean;
  muted: boolean;
  currentTime: number;
  duration: number;
  rate: PlaybackRate;
  showControls: boolean;
  lastTap: number;
  isFullscreen: boolean;
  isLoading: boolean;
  videoSize: { width: number; height: number };
}

export const useVideoPlayer = (videoSourcesLength: number) => {
  const videoRef = useRef<VideoRef>(null);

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
      const timer = setTimeout(() => setShowControls(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showControls]);

  const onLoad = (data: OnLoadData) => {
    setDuration(data.duration);
    setIsLoading(false);
  };

  const onProgress = (data: OnProgressData) => {
    setCurrentTime(data.currentTime);
  };

  const onLoadStart = () => {
    setIsLoading(true);
  };

  const onError = () => {
    setIsLoading(false);
  };

  const togglePlay = () => {
    setPaused((prev) => !prev);
    setShowControls(true);
  };

  const toggleMute = () => {
    setMuted((prev) => !prev);
  };

  const toggleRate = () => {
    const rates: PlaybackRate[] = [0.5, 0.75, 1.0, 1.25, 1.5, 2.0];
    const currentIndex = rates.indexOf(rate);
    const nextIndex = (currentIndex + 1) % rates.length;
    setRate(rates[nextIndex]);
  };

  const seek = (time: number) => {
    const clampedTime = Math.max(0, Math.min(time, duration));
    videoRef.current?.seek(clampedTime);
    setCurrentTime(clampedTime);
  };

  const seekForward = () => {
    seek(currentTime + 10);
  };

  const seekBackward = () => {
    seek(currentTime - 10);
  };

  const handleTap = (event: any) => {
    const now = Date.now();
    const isDoubleTap = lastTap && now - lastTap < 300;

    if (isDoubleTap) {
      const tapX = event.nativeEvent.locationX;
      const screenCenter = videoSize.width / 2;

      if (tapX > screenCenter) {
        seekForward();
      } else {
        seekBackward();
      }
    } else {
      setShowControls(true);
    }

    setLastTap(now);
  };

  const enterFullscreen = () => {
    setIsFullscreen(true);
    Orientation.lockToLandscape();
  };

  const exitFullscreen = () => {
    setIsFullscreen(false);
    Orientation.lockToPortrait();
  };

  const toggleFullscreen = () => {
    if (isFullscreen) {
      exitFullscreen();
    } else {
      enterFullscreen();
    }
  };

  const nextVideo = () => {
    const nextIndex = (index + 1) % videoSourcesLength;
    setIndex(nextIndex);
    resetVideoState();
  };

  const prevVideo = () => {
    const prevIndex = (index - 1 + videoSourcesLength) % videoSourcesLength;
    setIndex(prevIndex);
    resetVideoState();
  };

  const resetVideoState = () => {
    setPaused(true);
    setCurrentTime(0);
    setDuration(0);
    setRate(1.0);
  };

  const handleProgressPress = (event: any) => {
    const tapX = event.nativeEvent.locationX;
    const progressRatio = tapX / videoSize.width;
    const targetTime = progressRatio * duration;
    seek(targetTime);
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  return {
    videoRef,
    state: {
      index,
      paused,
      muted,
      currentTime,
      duration,
      rate,
      showControls,
      lastTap,
      isFullscreen,
      isLoading,
      videoSize,
    },
    handlers: {
      onLoad,
      onProgress,
      onLoadStart,
      onError,
      togglePlay,
      toggleMute,
      toggleRate,
      seekForward,
      seekBackward,
      handleTap,
      toggleFullscreen,
      nextVideo,
      prevVideo,
      handleProgressPress,
    },
    utils: {
      formatTime,
    },
  };
};
