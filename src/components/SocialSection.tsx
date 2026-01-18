import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import SendButton from './SendButton'
import SocialCircle from './SocialCircle'
import {s} from 'react-native-size-matters'

const SocialSection = ({title,icons}) => {
  return (
    <View style={styles.container}>
      {/* <SocialCircle/> */}
      <View  style={styles.circle}>
        {icons}
      </View>
      <Text style={styles.text}>{title}</Text>
      <SendButton/>
      
    </View>
  )
}

export default SocialSection

const styles = StyleSheet.create({
  container:{
    flexDirection:'row',
    alignItems:'center',
    borderBottomWidth:1,
    borderBottomColor:'#E4E6E8'
  },
  text:{
    marginStart:s(14),
    flex:1,
    fontSize:s(12),
    color:'#8083A3',
    fontWeight:'600'
  },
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