import React, { useContext, useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useFont } from '../context/FontContext';

const Header = ({ navigation, coin, show }) => {
  const fonts = useFont();

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() =>  {
          navigation.goBack();
          }
        }>
          <Image source={require('../../assets/header/back.png')} />
      </TouchableOpacity>
      {show &&
      <View style={styles.wrapper}> 
        <Image source={require('../../assets/header/coin.png')} />
        <Text style={[styles.text, { fontFamily: fonts.regular }]}>{coin}</Text>
      </View>
      }
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 999,
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    color: '#fff',
  },
  text: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 900,
    position: 'absolute',
    zIndex: 999
  },
});

export default Header;
