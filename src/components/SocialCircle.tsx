import { StyleSheet, Text, View ,TouchableOpacity} from 'react-native'
import React from 'react'
import {s} from 'react-native-size-matters'
import SendIcon from '../assets/SendIcon'
const SocialCircle = () => {
  return (
    <View  style={styles.circle}>
      <View>
        <SendIcon/>                                                                                        
      </View>
    </View>
  )
}

export default SocialCircle

const styles = StyleSheet.create({
  circle:{
    width:s(46),
    height:s(46),
    borderRadius:s(23),
    justifyContent:'center',
    alignItems:'center',
    backgroundColor:'white',
    borderWidth:1
  }
})