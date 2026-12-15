import React from "react";
import { StyleSheet, View } from "react-native";
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";

const BasicPanGestureRevise = () => {
  const sv = useSharedValue(1);
  const rAnimatedStyle = useAnimatedStyle(() => {
    return {
      // height: sv.value === 1 ? 100 : 2000,
    };
  });
  const panGesture = Gesture.Pan()
    .onBegin((e) => {})
    .onEnd((e) => {});
  return (
    <GestureHandlerRootView>
      <View style={styles.container}>
        <GestureDetector gesture={panGesture}>
          <Animated.View style={[styles.box, rAnimatedStyle]} />
        </GestureDetector>
        <View style={styles.bgBlack} />
      </View>
    </GestureHandlerRootView>
  );
};

export default BasicPanGestureRevise;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  box: {
    backgroundColor: "#18a1dc",
    width: 120,
    height: 120,
    borderRadius: 30,
    borderCurve: "continuous",
  },
  bgBlack: {
    backgroundColor: "#000",
    position: "absolute",
    top: "50%",
    left: 0,
    height: "50%",
    width: "100%",
    zIndex: -1,
  },
});
