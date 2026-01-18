import { StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import { s } from 'react-native-size-matters';
import Entypo from '@expo/vector-icons/Entypo';

const BackButton = () => {
  return (
    <TouchableOpacity style={styles.backbutton}>
      <Entypo name="chevron-left" size={s(24)} color="black" />
    </TouchableOpacity>
  );
};

export default BackButton;

const styles = StyleSheet.create({
  backbutton: {
    height: s(40),
    width: s(40),
    borderRadius: s(20),
    alignItems: 'center',
    justifyContent: 'center',
  },
});
