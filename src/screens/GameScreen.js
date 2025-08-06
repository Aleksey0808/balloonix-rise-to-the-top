import React, { useState, useEffect, useContext, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
  Animated
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useChicken } from '../context/ChickenContext';
import { useFont } from '../context/FontContext';
import Header from '../components/Header';
import WinModal from '../components/WinModal';
import LosseModal from '../components/LosseModal';

const { width, height } = Dimensions.get('window');

const GameScreen = ({ navigation }) => {
  const { coins, addCoins } = useChicken();
  const fonts = useFont();
  const imageHeight = useRef(new Animated.Value(40)).current; 
  const intervalRef = useRef(null);
  const [randomNumber, setRandomNumber] = useState(Math.floor(Math.random() * 331) + 60);
  const [reach, setReach] = useState(null)
  const [winVisible, setWinVisible] = useState(false)
  const [losseVisible, setLosseVisible] = useState(false)

console.log('coins', coins)

useEffect(() => {
  if (reach === null) return; 
  // console.log(`randomNumber: ${randomNumber}, reach: ${reach}`);
  if (reach >= randomNumber - 20 && reach <= randomNumber + 20) {
    // console.log('win');
    setWinVisible(true)
    addCoins(1)
  } else {
    // console.log('loose');
    setLosseVisible(true)
  }
}, [reach, randomNumber]);

  const handleTouchPressIn = () => {
   const animate = () => {
    Animated.sequence([
      Animated.timing(imageHeight, {
        toValue: 420,
        duration: 2000,
        useNativeDriver: false,
      }),
      Animated.timing(imageHeight, {
        toValue: 40,
        duration: 2000,
        useNativeDriver: false,
      }),
    ]).start(({ finished }) => {
      if (finished && intervalRef.current) animate();
    });
  };
  intervalRef.current = true;
  animate();
  };

  const handleTouchPressOut = () => {
    if (intervalRef.current) {
    imageHeight.stopAnimation((value) => {
      const meters = Math.round(900 - ((value - 40) / (420 - 40)) * 900);
      setReach(meters + 20)
    });
    intervalRef.current = null;
  }
  };
  
  return (
    <ImageBackground
      source={require('../../assets/game/background.png')}
      style={styles.backgroundImg}
    >
      <Header 
        navigation={navigation} 
        coin={coins}
        show={true}
      />
      <SafeAreaView style={styles.container}>
        <Text style={[styles.title, { fontFamily: fonts.regular }]}>Hold to Fly Higher!</Text>
        <Image style={styles.chichen} source={require('../../assets/game/chichen.png')} />
        <View style={styles.wrapper}>
          <View style={styles.reach}>
            <Text style={[styles.reachText, { fontSize: 28, fontFamily: fonts.regular }]}>Reach:</Text>
            <Text style={[styles.reachText, {  fontSize: 38, fontFamily: fonts.regular }]}>{randomNumber}m</Text>
           
          </View>
        <View></View>
        <View style={styles.indicatorContainer}>
          <View style={styles.indicatorWrapper}>
            <Animated.Image style={[styles.arrow, { top: imageHeight, }]} source={require('../../assets/rules/arrow.png')} />
            <Image style={styles.flask} source={require('../../assets/rules/flask.png')} />
            <Image 
              style={[styles.filler, { height: ((randomNumber - 100) / 800) * 380 + 40 }]} 
              source={require('../../assets/rules/filler.png')} />
          </View>
          <View style={styles.textWrapper}>
            <Text style={[styles.text, { fontFamily: fonts.regular }]}>900m</Text>
            <Text style={[styles.text, { fontFamily: fonts.regular }]}>800m</Text>
            <Text style={[styles.text, { fontFamily: fonts.regular }]}>700m</Text>
            <Text style={[styles.text, { fontFamily: fonts.regular }]}>600m</Text>
            <Text style={[styles.text, { fontFamily: fonts.regular }]}>500m</Text>
            <Text style={[styles.text, { fontFamily: fonts.regular }]}>400m</Text>
            <Text style={[styles.text, { fontFamily: fonts.regular }]}>300m</Text>
            <Text style={[styles.text, { fontFamily: fonts.regular }]}>200m</Text>
            <Text style={[styles.text, { fontFamily: fonts.regular }]}>100m</Text>
          </View>
        </View>
        </View>
        <TouchableOpacity style={styles.playButton} 
          onPressIn={handleTouchPressIn}
          onPressOut={handleTouchPressOut}
          >
          <Image source={require('../../assets/game/press.png')} />
        </TouchableOpacity>
      </SafeAreaView>
      <WinModal 
        visible={winVisible}
        onClose={() => {
          setWinVisible(false)
          setRandomNumber(Math.floor(Math.random() * 331) + 60);
          setReach(null);
        }}
       />
      <LosseModal 
        visible={losseVisible}
        onClose={() => {
          setLosseVisible(false)
          setReach(null);
        }}
        height={reach}
        coins={coins}
       />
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
    // justifyContent: 'center',
    marginTop: 20,
  },
  wrapper: {
    flexDirection: 'row',
    // alignItems: 'center',
    width: '100%',
    justifyContent: 'space-between',
    marginTop: -20,
  },
  reach: {

  },
  title: {
    fontSize: 18,
    color: '#000',
    fontWeight: 900,
    marginBottom: 40,
  },
  reachText: {
    color: '#000',
    fontWeight: 900,
    // width: '20%',
  },
  chichen: {
    position: 'absolute',
    bottom: 0,
    left: 0
  },
   playButton: {
    position: 'absolute',
    bottom: 60,
    right: 20,
  },
  indicatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  indicatorWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrow: {
    position: 'absolute',
    // top: 165,
    left: -20,
    zIndex: 999,
    height: 55,
  },
  flask: {
    // position: 'absolute',
    overflow: 'hidden'
  },
  filler: {
    position: 'absolute',
    bottom: 30,
    borderRadius: 30,

  },
  textWrapper: {
    alignItems: 'center',
    gap: 20,
  },
  text: {
    fontSize: 16,
    color: '#441D03',
    fontWeight: 900,
  },
});

export default GameScreen;