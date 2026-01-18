import { StyleSheet, Text, View ,FlatList} from 'react-native'
import React from 'react'
import {s,vs} from 'react-native-size-matters'
import TopTabs from '../../components/TopTabs'
import MediatationTabs from '../../components/MediatationTabs'
import { dummyData } from '../../data/data'

const HomeScreen = () => {
  return (
    <View style={{
      paddingTop:vs(50),
      paddingHorizontal:s(16)
    }}>
      <Text style={{
        color:'#1D150F',
        fontSize:s(20),
        fontWeight:'bold',
        marginBottom:vs(6)
      }}>Meditations</Text>
      <Text style={{
        color:'#2C2016',
        fontSize:s(14),
        marginBottom:vs(16)
      }}>Lorem Ipsum is simply dummy text</Text>

      <TopTabs/>
      <FlatList
        data={dummyData}
        keyExtractor={item=> item.id}
        renderItem={({item})=> <MediatationTabs imageUrl={item.image} title={item.title} date={item.date}/>}
        showsVerticalScrollIndicator={false}
        numColumns={2}
        columnWrapperStyle={{
          marginBottom:vs(16),
          justifyContent:'space-between'
        }}>
      </FlatList>
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({})