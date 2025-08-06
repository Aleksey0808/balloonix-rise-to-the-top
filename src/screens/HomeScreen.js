import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
  FlatList,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useChicken } from '../context/ChickenContext';
import { useFont } from '../context/FontContext';

const { width, height } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const { coins } = useChicken();
  const fonts = useFont();
  
  return (
    <ImageBackground
      source={require('../../assets/home/background.png')}
      style={styles.backgroundImg}
    >
      <SafeAreaView style={styles.container}>
        <TouchableOpacity style={styles.settings} onPress={() =>  {
            navigation.navigate('Settings');
            }
          }>
          <Image source={require('../../assets/home/settings.png')} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.playButton} onPress={() =>  {
            navigation.navigate('Rules');
            }
          }>
          <Image source={require('../../assets/home/start.png')} />
        </TouchableOpacity>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settings: {
    position: 'absolute',
    top: 140,
    right: 40,
  },
  playButton: {
    position: 'absolute',
    bottom: 240,
    right: 40,
  },
});

export default HomeScreen;