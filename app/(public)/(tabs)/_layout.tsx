import { Tabs } from "expo-router";
import { useEffect } from "react";
import { Image } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { heightPercentageToDP } from "react-native-responsive-screen";

const layout = () => {
  const translateY = useSharedValue(60);
  const opacity = useSharedValue(0);

  useEffect(() => {
    translateY.value = withTiming(0, {
      duration: 500,
      easing: Easing.out(Easing.exp),
    });

    opacity.value = withTiming(1, {
      duration: 600,
      easing: Easing.out(Easing.ease),
    });
  }, [opacity, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: true,
        tabBarActiveTintColor: "#7b25e5",
        tabBarStyle: {
          backgroundColor: "#fff",
          borderTopWidth: 0,
          borderTopColor: "transparent",
          elevation: 0,
          shadowColor: "transparent",
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0,
          shadowRadius: 0,

          marginTop: 0,
          paddingTop: 0,
        },

        tabBarLabelStyle: {
          paddingVertical: heightPercentageToDP(0.8),
          fontFamily: "Rubik_400Regular",
          fontSize: heightPercentageToDP(1.3),
        },
        tabBarItemStyle: {
          paddingBottom: heightPercentageToDP(0.8),
        },
      }}
    >
      <Tabs.Screen
        name="Video"
        options={{
          headerShown: false,
          tabBarIcon: ({ color, focused, size }) => (
            <Animated.View
              style={[
                {
                  height: 1,
                  justifyContent: "center",
                  paddingBottom: heightPercentageToDP(2.8),
                  alignItems: "center",
                },
                animatedStyle,
              ]}
            >
              {/* style={{
                height: 1,
                justifyContent: "center",
                paddingBottom: heightPercentageToDP(2.8),
                alignItems: "center",
              }} */}

              {focused ? (
                <Image
                  source={require("@/assets/images/video.png")}
                  style={{
                    height: heightPercentageToDP(5),
                    width: heightPercentageToDP(5),
                  }}
                  resizeMode="contain"
                />
              ) : (
                <Image
                  source={require("@/assets/images/videoUnclick.png")}
                  style={{
                    height: heightPercentageToDP(5),
                    width: heightPercentageToDP(5),
                  }}
                  resizeMode="contain"
                />
              )}
            </Animated.View>
          ),
        }}
      />{" "}
      <Tabs.Screen
        name="Character"
        options={{
          headerShown: false,
          tabBarIcon: ({ color, focused, size }) => (
            <Animated.View
              style={[
                {
                  height: 1,
                  justifyContent: "center",
                  paddingBottom: heightPercentageToDP(2.8),
                  alignItems: "center",
                },
                animatedStyle,
              ]}
            >
              {/* style={{
                height: 1,
                justifyContent: "center",
                paddingBottom: heightPercentageToDP(2.8),
                alignItems: "center",
              }} */}

              {focused ? (
                <Image
                  source={require("@/assets/images/menu.png")}
                  style={{
                    height: heightPercentageToDP(5),
                    width: heightPercentageToDP(5),
                  }}
                  resizeMode="contain"
                />
              ) : (
                <Image
                  source={require("@/assets/images/menuUnclick.png")}
                  style={{
                    height: heightPercentageToDP(5),
                    width: heightPercentageToDP(5),
                  }}
                  resizeMode="contain"
                />
              )}
            </Animated.View>
          ),
        }}
      />
    </Tabs>
  );
};

export default layout;
