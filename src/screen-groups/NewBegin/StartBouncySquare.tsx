import { Pressable, StyleSheet, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

const StartBouncySquare = () => {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const scale = useSharedValue(1);
  const rotate = useSharedValue(0);
  const boxAnimatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        // it should always be this lines
        { translateX: translateX.value },
        { translateY: translateY.value },
        { scale: scale.value },
        { rotate: `${rotate.value}deg` },
      ],
    };
  });
  return (
    <View style={styles.container}>
      <Animated.View
        style={[styles.box, boxAnimatedStyle]}
        onTouchStart={() => {
          scale.value = withTiming(1.2);
        }}
        onTouchEnd={() => {
          scale.value = withTiming(1);
          rotate.value = withTiming(rotate.value + 90);
          translateX.value = withTiming(0);
          translateY.value = withTiming(0);
        }}
      />
      <Pressable
        onPress={() => {
          const MaxTranslationAmountX = 150;
          const MaxTranslationAmountY = 100;

          const tX =
            Math.random() * (2 * MaxTranslationAmountX) - MaxTranslationAmountX;
          const tY =
            Math.random() * (2 * MaxTranslationAmountY) - MaxTranslationAmountY;

          translateX.value = withTiming(tX, {
            duration: 1000,
            easing: Easing.bounce,
          });
          translateY.value = withTiming(tY, { duration: 1000 });
        }}
        style={styles.btn}
      />
    </View>
  );
};

export default StartBouncySquare;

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
  btn: {
    width: 64,
    height: 64,
    backgroundColor: "black",
    borderRadius: 32,
    position: "absolute",
    bottom: 70,
    right: 48,
  },
});
