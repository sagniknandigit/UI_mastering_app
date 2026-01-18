import { StyleSheet, Text, View ,TouchableOpacity} from 'react-native'
import React from 'react'
import {s} from 'react-native-size-matters'
import SendIcon from '../assets/SendIcon'
const SendButton = () => {
  return (
    <View  style={styles.circle}>
      <TouchableOpacity>
        <SendIcon/>                                                                                        
      </TouchableOpacity>
    </View>
  )
}

export default SendButton

const styles = StyleSheet.create({
  circle:{
    width:s(46),
    height:s(46),
    borderRadius:s(23),
    justifyContent:'center',
    alignItems:'center',
    backgroundColor:'#1077AF'
  }
})