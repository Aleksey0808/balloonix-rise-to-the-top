import React, { useState } from 'react';
import { View, TouchableOpacity, Image, Modal, StyleSheet, Text, ImageBackground } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFont } from '../context/FontContext';

const LosseModal = ({ visible, onClose, height, coins }) => {
  const fonts = useFont();
  const navigation = useNavigation();

  return (
    <Modal animationType="fade" transparent={true} visible={visible} onRequestClose={onClose}>
      <ImageBackground
        source={require('../../assets/modal/bgLosse.png')}
        style={styles.backgroundImg}
      >
        <TouchableOpacity style={styles.close} onPress={() => {
          navigation.navigate('Home');
          onClose()
        }}>
          <Image source={require('../../assets/modal/close.png')} />
        </TouchableOpacity>
      <View style={styles.centeredView}>
        <View style={styles.wrapper}>
          <Text style={[styles.text, { fontFamily: fonts.regular }]}>Game Over!</Text>
          <Text style={[styles.text, { fontFamily: fonts.regular }]}>Height: {height}m</Text>
          <Text style={[styles.text, { fontFamily: fonts.regular }]}>Score</Text>
        </View>
        <View style={styles.wrapperCoin}>
          <Image style={styles.coin} source={require('../../assets/modal/coin.png')} />
          <Text style={[styles.textCoin, { fontFamily: fonts.regular }]}>{coins}</Text>
        </View>
      </View>
        <TouchableOpacity style={styles.again} onPress={() => {
            onClose();
          }}>
            <Image source={require('../../assets/modal/again.png')} />
        </TouchableOpacity>
      </ImageBackground>
    </Modal>
  );
};

const styles = StyleSheet.create({
   backgroundImg: {
    flex: 1,
    alignItems: 'center',
  },
  centeredView: {
    marginTop: 500,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 40,
  },
  modalView: {
    flex: 1,
    // width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  close: {
    position: 'absolute',
    top: 40,
    right: 40,
  },
  again: {
    marginTop: 'auto',
    marginBottom: 80
  },
  wrapperCoin: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  textCoin: {
    position: 'absolute',
    fontSize: 18,
    color: '#fff',
    fontWeight: 900,
  },
   coin: {
    // position: 'absolute'
  },
  wrapper: {
    // position: 'absolute',
    // top: 200,
    alignItems: 'flex-start',
    gap: 10,
    
  },
   text: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 900,
  },
});

export default LosseModal;