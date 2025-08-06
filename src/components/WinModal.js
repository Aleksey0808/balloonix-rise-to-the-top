import React, { useState } from 'react';
import { View, TouchableOpacity, Image, Modal, StyleSheet, Text, ImageBackground } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFont } from '../context/FontContext';

const WinModal = ({ visible, onClose }) => {
  const fonts = useFont();
  const navigation = useNavigation();

  return (
    <Modal animationType="fade" transparent={true} visible={visible} onRequestClose={onClose}>
      <ImageBackground
        source={require('../../assets/modal/bgWin.png')}
        style={styles.backgroundImg}
      >
      <View style={styles.centeredView}>
        <View style={styles.wrapper}>
          <Text style={[styles.text, { fontFamily: fonts.regular }]}>Level Complete!</Text>
          <Text style={[styles.text, { fontFamily: fonts.regular }]}>You've made it through the sky!</Text>
        </View>
          <Image style={styles.coin} source={require('../../assets/modal/addCoin.png')} />
        <Text style={[styles.bootomtext, { fontFamily: fonts.regular }]}>Level Complete!</Text>
        <TouchableOpacity style={styles.next} onPress={() => {
          onClose();
        }}>
          <Image source={require('../../assets/modal/next.png')} />
        </TouchableOpacity>
      </View>
      </ImageBackground>
    </Modal>
  );
};

const styles = StyleSheet.create({
   backgroundImg: {
    flex: 1,
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: 'rgba(0, 0, 0, 0.67)',
  },
  modalView: {
    flex: 1,
    // width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  next: {
    position: 'absolute',
    bottom: 40,
    right: 20,
  },
   coin: {
    position: 'absolute',
    top: 300,
    right: 20,
  },
  wrapper: {
    position: 'absolute',
    top: 200,
    alignItems: 'center',
    gap: 10,
  },
   text: {
    fontSize: 23,
    color: '#000',
    fontWeight: 900,
  },
  bootomtext: {
    fontSize: 23,
    color: '#000',
    fontWeight: 900,
    marginTop: 'auto',
    marginBottom: 160
  },
});

export default WinModal;