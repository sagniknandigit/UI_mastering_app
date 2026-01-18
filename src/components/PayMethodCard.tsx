import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React from 'react';
import { s, vs } from 'react-native-size-matters';
import Entypo from '@expo/vector-icons/Entypo';

const PayMethodCard = ({ title, icon, isSelected = false, onPress }) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.wrapper} activeOpacity={0.8}>
      {isSelected && (
        <View style={styles.checkMarkContainer}>
          <Entypo name="check" size={12} color="#fff" />
        </View>
      )}
      <View style={[styles.card, isSelected && styles.selectedCardStyle]}>
        {icon}
      </View>
      <Text style={styles.label}>{title}</Text>
    </TouchableOpacity>
  );
};

export default PayMethodCard;

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    width: s(80),
  },
  card: {
    backgroundColor: '#F0F5FA',
    borderRadius: s(10),
    width: s(80),
    height: vs(70),
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    fontSize: s(13),
    color: '#464E57',
    textAlign: 'center',
    marginTop: vs(4),
  },
  selectedCardStyle: {
    backgroundColor: '#fff',
    borderWidth: s(2),
    borderColor: '#FF7622',
  },
  checkMarkContainer: {
    height: s(22),
    width: s(22),
    borderRadius: s(11),
    borderWidth: s(2),
    borderColor: '#fff',
    backgroundColor: '#FF7622',
    position: 'absolute',
    zIndex: 1,
    top: s(-6),
    right: s(-6),
    justifyContent: 'center',
    alignItems: 'center',
  },
});
