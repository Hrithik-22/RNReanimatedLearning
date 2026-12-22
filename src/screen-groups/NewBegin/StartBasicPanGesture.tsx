import React from "react";
import { StyleSheet, View } from "react-native";
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

const StartBasicPanGesture = () => {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const context = useSharedValue({ x: 0, y: 0 });
  const isDragging = useSharedValue(false);
  const rotate = useDerivedValue(() => {
    return withSpring(isDragging.value ? "45deg" : "0deg");
  });
  const scale = useDerivedValue(() => {
    return withSpring(isDragging.value ? 0.9 : 1);
  });
  const color = useDerivedValue(() => {
    if (isDragging.value) {
      return "#18a1dc";
    }
    const isInWhiteSpace = translateY.value < 0;
    if (isInWhiteSpace) return "#000";
    const isInBlackSpace = translateY.value > 0;
    if (isInBlackSpace) return "#fff";
    return "#18a1dc";
  });
  const animateColor = useDerivedValue(() => {
    return withSpring(color.value);
  });
  const rAnimatedStyle = useAnimatedStyle(() => {
    return {
      backgroundColor: animateColor.value,
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { rotate: rotate.value },
        { scale: scale.value },
      ],
    };
  });
  const gesture = Gesture.Pan()
    .onBegin((e) => {
      context.value = { x: translateX.value, y: translateY.value };
      isDragging.value = true;
    })
    .onUpdate((e) => {
      const { translationX, translationY } = e;
      translateX.value = withSpring(translationX + context.value.x);
      translateY.value = withSpring(translationY + context.value.y);
    })
    .onFinalize(() => {
      isDragging.value = false;
    });
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={styles.container}>
        <GestureDetector gesture={gesture}>
          <Animated.View style={[styles.box, rAnimatedStyle]} />
        </GestureDetector>
        <View style={styles.background} />
      </View>
    </GestureHandlerRootView>
  );
};

export default StartBasicPanGesture;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  box: {
    backgroundColor: "#18a1dc",
    width: 120,
    height: 120,
    borderRadius: 30,
    borderCurve: "continuous",
  },
  background: {
    position: "absolute",
    top: "50%",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "black",
    zIndex: -1,
  },
});
