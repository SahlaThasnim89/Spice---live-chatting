import { AuthProvider } from "@/contexts/authContext";
import { Stack } from "expo-router";
import { StyleSheet } from "react-native";
import "react-native-reanimated";
import { SafeAreaProvider } from "react-native-safe-area-context";


const StackLayout=()=>{
  return (
  <Stack screenOptions={{headerShown:false}}>
    <Stack.Screen name="(main)/profileModal" options={{presentation:"modal"}}/>
  </Stack>
  )
}

const RootLayout=()=>{
  return (
    <SafeAreaProvider>
    <AuthProvider>
      <StackLayout/>
    </AuthProvider>
    </SafeAreaProvider>
  )
}

export default RootLayout;

const styles=StyleSheet.create({})

