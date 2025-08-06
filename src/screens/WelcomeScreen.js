import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';

const WelcomeScreen = ({ navigation }) => {
  const fonts = useFont();

  return (
      <ImageBackground
        source={require('../../assets/welcome/background.png')}
        style={styles.backgroundImg}
      >
      <SafeAreaView style={styles.container}>
        <Image style={styles.image} source={require('../../assets/welcome/book.png')} />
        <View style={styles.wrapperButton}>
          <TouchableOpacity style={styles.nextButton} onPress={() =>  {
              navigation.navigate('Home');
          }
        }>
            <Image source={require('../../assets/welcome/play.png')} />
          </TouchableOpacity>
        </View>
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
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },
  image: {
    marginTop: 140,
  },
  wrapperButton: {
    width: '100%',
    alignItems: 'flex-end'
  },
  nextButton: {
    marginTop: 100,
  },
});

export default WelcomeScreen;