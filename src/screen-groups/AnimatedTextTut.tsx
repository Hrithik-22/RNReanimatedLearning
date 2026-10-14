import React from "react";
import { StyleSheet, View } from "react-native";

const AnimatedTextTut = () => {
  return <View style={styles.container}></View>;
};

export default AnimatedTextTut;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ecf0f1",
  },
  containerStyle: {},
  textStyle: {
    fontSize: 28,
    fontStyle: "normal",
    fontWeight: "bold",
    fontFamily: "Menlo",
    marginBottom: 14,
  },
});
