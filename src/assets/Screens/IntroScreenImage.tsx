import { StyleSheet, Text, View,Image } from 'react-native'
import React from 'react'
import FoodLogo from '../FoodLogo'  
import SunImage from '../SunImage'
const IntroScreenImage = () => {
  return (
    <View style={styles.container}>
      <FoodLogo/>
      <SunImage style={styles.sunimage}/>
    </View>
  )
}

export default IntroScreenImage

const styles = StyleSheet.create({
  container:{
    backgroundColor:'white',
    flex:1,
    justifyContent:'center',
    alignItems:'center',
    position:'relative'
  },
  sunimage:{
    position:'absolute',
    bottom:0,
    right:0
  }
})