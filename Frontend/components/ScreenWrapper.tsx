import { colors } from "@/constants/theme";
import { ScreenWrapperProps } from "@/types";
import React from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  Dimensions,
  ImageBackground,
  Platform,
  StatusBar,
  StyleSheet,
  View,
} from "react-native";

const { height } = Dimensions.get("window");

const ScreenWrapper = ({
  style,
  children,
  showPattern = false,
  isModal = false,
  bgOpacity = 1,
}: ScreenWrapperProps) => {
  const insets = useSafeAreaInsets();


  // let paddingTop = Platform.OS == "ios" ? height * 0.06 : 40;
    let paddingTop = Platform.OS == "ios" ? height * 0.06 : insets.top + 12;
  // let paddingBottom = 25;
  let paddingBottom=insets.bottom + 12
  let paddingLeft=10;
  let paddingRight=10;
  let marginTop;



  if (isModal) {
    // paddingTop = Platform.OS == "ios" ? height * 0.02 : 45;
    paddingTop=insets.top + 16
    // paddingBottom = height * 0.02;
    paddingBottom=insets.bottom + 16
    paddingLeft;
    paddingRight;

  }

  return (
    <ImageBackground
      style={{
        flex: 1,
        backgroundColor: isModal ? colors.white : colors.neutral900,
      }}
      imageStyle={{ opacity: showPattern ? bgOpacity : 0 }}
      source={require("../assets/images/bgPattern.png")}
    >
      <View style={[{ paddingTop, paddingBottom,paddingLeft,paddingRight, flex: 1 }, style]}>
        <StatusBar backgroundColor={'transparent'} barStyle={isModal ? "dark-content" : "light-content"}></StatusBar>
        {children}
      </View>
    </ImageBackground>
  );
};

export default ScreenWrapper;

const styles = StyleSheet.create({});
