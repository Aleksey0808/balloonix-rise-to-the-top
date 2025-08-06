
import { View, Image, StyleSheet, StatusBar, AppState, Linking } from "react-native";
import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { requestTrackingPermissionsAsync } from "expo-tracking-transparency";
import { navigationRef, replace } from './src/navigationRef';
import { FontProvider } from "./src/context/FontContext";
import { ChickenProvider } from "./src/context/ChickenContext";
import { SoundProvider } from "./src/context/SoundProvider";
import PreviewScreen from "./src/screens/PreviewScreen";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import HomeScreen from "./src/screens/HomeScreen";
import RulesScreen from "./src/screens/RulesScreen";
import GameScreen from "./src/screens/GameScreen";
import SettingsScreen from "./src/screens/SettingsScreen";

const Stack = createStackNavigator();

export default function App() {

useEffect(() => {
  const handleDeepLink = (url) => {
    if (!url || globalThis.__deeplinkRedirected) return;

    globalThis.__deeplinkRedirected = true;
    replace('Preview');
  };

  Linking.getInitialURL().then(handleDeepLink);

  const subscription = Linking.addEventListener('url', ({ url }) => {
    handleDeepLink(url);
  });

  return () => subscription.remove();
}, []);


  const getPermission = async () => {
    if (AppState.currentState === "active") {
      await requestTrackingPermissionsAsync();
    } else {
      setTimeout(() => getPermission(), 100);
    }
  };

  useEffect(() => {
    getPermission();
  }, []);

  return (
    <SoundProvider>  
    <FontProvider>
    <ChickenProvider>
      <NavigationContainer ref={navigationRef}>
      <StatusBar 
            barStyle="light-content" 
            backgroundColor="transparent" 
            translucent 
          />
        <Stack.Navigator initialRouteName="Preview">
          <Stack.Screen name="Preview" component={PreviewScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />  
          <Stack.Screen name="Rules" component={RulesScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Game" component={GameScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>
    </ChickenProvider>
    </FontProvider>
    </SoundProvider> 
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#28ece740", 
    position: "absolute",
    bottom: 0,
    height: 80,
    borderTopRightRadius: 24,
    borderTopLeftRadius: 24,
  },
  iconWrapper: {
    marginTop: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    resizeMode: "contain",
  },
  activeIndicator: {

  },
  tabBarLabel: {
    // color: "#FFFFFF",
    fontSize: 12,
    marginTop: 10,
    marginBottom: 5,
  },
});
