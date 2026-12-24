import React from "react";
import { StyleSheet } from "react-native";
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from "react-native-gesture-handler";
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedReaction,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";

const circleRadius = 40;
const StartSpatialGesture = () => {
  const left = useSharedValue(0);
  const top = useSharedValue(0);
  const scale = useSharedValue(0);

  const prevLeft = useSharedValue(0);
  const prevTop = useSharedValue(0);
  const tapGesture = Gesture.Tap().onBegin((e) => {
    prevLeft.value = left.value;
    prevTop.value = top.value;
    top.value = e.y - circleRadius;
    left.value = e.x - circleRadius;
  });
  const tapAnimatedStyle = useAnimatedStyle(() => {
    return {
      left: withTiming(left.value),
      top: withTiming(top.value),
      transform: [{ scale: scale.value }],
    };
  });

  const prevAnimatedStyle = useAnimatedStyle(() => {
    return {
      left: withTiming(prevLeft.value),
      top: withTiming(prevTop.value),
    };
  });
  const animatedLeft = useDerivedValue(() => {
    return withTiming(left.value, {
      duration: 500,
      easing: Easing.out(Easing.quad),
    });
  });
  const animatedTop = useDerivedValue(() => {
    return withTiming(top.value, {
      duration: 500,
      easing: Easing.out(Easing.quad),
    });
  });
  const animatedStyle = useAnimatedStyle(() => {
    return {
      left: withSpring(animatedLeft.value),
      top: withSpring(animatedTop.value),
    };
  });

  useAnimatedReaction(
    () => {
      return left.value;
    },
    (curr, prev) => {
      if (curr !== prev && curr !== 0) {
        cancelAnimation(scale);
        scale.value = 0;
        scale.value = withSpring(1);
      }
    },
  );
  return (
    <GestureHandlerRootView style={styles.container}>
      <GestureDetector gesture={tapGesture}>
        <Animated.View style={styles.mainContainer}>
          <Animated.View style={[styles.circle, tapAnimatedStyle]} />
          <Animated.View style={[styles.circle, prevAnimatedStyle]} />
          <Animated.View
            style={[
              styles.circle,
              { backgroundColor: "#18a1dc" },
              animatedStyle,
            ]}
          />
        </Animated.View>
      </GestureDetector>
    </GestureHandlerRootView>
  );
};

export default StartSpatialGesture;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  mainContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "black",
  },
  circle: {
    position: "absolute",
    backgroundColor: "#2f2f2f",
    width: circleRadius * 2,
    height: circleRadius * 2,
    borderRadius: circleRadius,
  },
});
