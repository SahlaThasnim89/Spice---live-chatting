import Button from "@/components/Button";
import ScreenWrapper from "@/components/ScreenWrapper";
import Typo from "@/components/Typo";
import { colors, spacingX } from "@/constants/theme";
import { verticalScale } from "@/utils/styling";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { spacingY } from "./../../constants/theme";

const Welcome = () => {
  const router=useRouter()
  return (
    <ScreenWrapper showPattern={true} bgOpacity={0.5}>
      <View style={styles.container}>
        <View style={{ alignItems: "center" }}>
          <Typo color={colors.white} size={43} fontWeight={"900"}>
            Spice
          </Typo>
        </View>
      </View>

      <Animated.Image
        entering={FadeIn.duration(700).springify()}
        source={require("../../assets/images/welcome.png")}
        style={styles.welcomeImage}
        resizeMode={"contain"}
      />

      <View style={{display:"flex", alignItems:'center'}}>
        <Typo color={colors.white} size={30} fontWeight={"600"}
          >Stay Connected</Typo>
          <Typo color={colors.white} size={30} fontWeight={"600"}
          >with your friends</Typo>
          <Typo color={colors.white} size={30} fontWeight={"600"}
          >and family</Typo>
      </View>
      <Button style={{backgroundColor:colors.white,marginTop:40}} onPress={()=>router.push('/(auth)/register')}>
        <Typo size={23} fontWeight={'bold'}>Get Started</Typo></Button>
    </ScreenWrapper>
  );
};

export default Welcome;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-around",
    paddingHorizontal: spacingX._20,
    marginVertical: spacingY._10,
  },
  background: {
    flex: 1,
    backgroundColor: colors.neutral900,
  },
  welcomeImage: {
    height: verticalScale(300),
    aspectRatio: 1,
    alignSelf: "center",
  },
});
