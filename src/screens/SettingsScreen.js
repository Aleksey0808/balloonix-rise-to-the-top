import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
  Switch,
  Linking
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useChicken } from '../context/ChickenContext';
import { useFont } from '../context/FontContext';
import Header from '../components/Header';
import { useSound } from '../context/SoundProvider'; 

const { width, height } = Dimensions.get('window');

const SettingsScreen = ({ navigation }) => {
  const { coins } = useChicken();
  const fonts = useFont();
  const { isMusicOn, setIsMusicOn, isSoundOn, setIsSoundOn, playClickSound } = useSound();

  const handlePolicy = () => {
    Linking.openURL('https://returnprofit.icu/balloonixfeatherflight-policy');
    isSoundOn && playClickSound();
  };

  const handleTerms = () => {
    Linking.openURL('https://returnprofit.icu/balloonixfeatherflight-terms');
    isSoundOn && playClickSound();
  };

  const toggleMusic = () => {
    setIsMusicOn(!isMusicOn);
    isSoundOn && playClickSound();
  };

  const toggleSound = () => {
    setIsSoundOn(!isSoundOn);
    isSoundOn && playClickSound();
  };

  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.backgroundImg}
    >
      <Header navigation={navigation} />
      <SafeAreaView style={styles.container}>
        <View style={styles.wrapper}>
        <Image style={styles.board} source={require('../../assets/settings/board.png')} />
          <View style={styles.wrapperLink}>
            <View style={styles.wrapperItem}>
              <Image source={require('../../assets/settings/sounds.png')} />
              <Switch
                value={isSoundOn}
                onValueChange={toggleSound}
                trackColor={{ false: '#767577', true: '#81b0ff' }}
                thumbColor={isSoundOn ? '#f5dd4b' : '#f4f3f4'}
              />
              <TouchableOpacity onPress={handlePolicy}>
                <Image source={require('../../assets/settings/privacy.png')} />
              </TouchableOpacity>
              
              
            </View>
            <View style={styles.wrapperItem}>
              <Image source={require('../../assets/settings/music.png')} />
              <Switch
                value={isMusicOn}
                onValueChange={toggleMusic}
                trackColor={{ false: '#767577', true: '#81b0ff' }}
                thumbColor={isMusicOn ? '#f5dd4b' : '#f4f3f4'}
              />
              <TouchableOpacity onPress={handleTerms}>
                <Image source={require('../../assets/settings/terms.png')} />
              </TouchableOpacity>
            </View>
          </View>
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
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center', 
  },
  board: {
    position: 'absolute',
    // top: 0 
  },
  wrapperLink: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    justifyContent: 'center',
    gap: 20,
  },
  wrapperItem: {
    alignItems: 'center',
    flexDirection:  'column',
    gap: 10, 
  },
});

export default SettingsScreen;