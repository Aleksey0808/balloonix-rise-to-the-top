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
import Header from '../components/Header';

const { width, height } = Dimensions.get('window');

const RulesScreen = ({ navigation }) => {
  const { coins } = useChicken();
  const fonts = useFont();
  
  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.backgroundImg}
    >
      <Header navigation={navigation} />
      <SafeAreaView style={styles.container}>
        <View style={styles.wrapper}>
          <View style={styles.reach}>
            <Text style={[styles.reachText, { fontFamily: fonts.regular }]}>Hold to Fly Higher!</Text>
            <Image style={styles.chichen} source={require('../../assets/rules/chichen.png')} />
            <Text style={[styles.reachText, { fontFamily: fonts.regular }]}>
                Reach New Heights {'\n'}
                Your goal is to climb {'\n'}
                as high as possible. {'\n'}
                Watch your height on {'\n'}
                the progress bar on {'\n'}
                the right.
            </Text>
          </View>
        <View></View>
        <View style={styles.indicatorContainer}>
          <View style={styles.indicatorWrapper}>
            <Image style={styles.arrow} source={require('../../assets/rules/arrow.png')} />
            <Image style={styles.flask} source={require('../../assets/rules/flask.png')} />
            <Image style={styles.filler} source={require('../../assets/rules/filler.png')} />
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
        <TouchableOpacity style={styles.playButton} onPress={() =>  {
            navigation.navigate('Game');
            }
          }>
          <Image source={require('../../assets/rules/play.png')} />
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
  wrapper: {
    flexDirection: 'row',
    // alignItems: 'center',
    width: '100%',
    justifyContent: 'space-between',
    marginTop: -20,
  },
  reach: {

  },
  reachText: {
    fontSize: 18,
    color: '#000',
    fontWeight: 900,
    // width: '20%',
  },
  chichen: {
    marginBottom: 20,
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
    top: 165,
    left: -20,
    zIndex: 999
  },
  flask: {
    // position: 'absolute',
  },
  filler: {
    position: 'absolute',
    bottom: 30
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

export default RulesScreen;