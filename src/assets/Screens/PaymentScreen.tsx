import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import BackButton from '../../components/BackButton'
import {s,vs} from 'react-native-size-matters'
import PayMethodCard from '../../components/PayMethodCard'
import PaymentList from '../../components/PaymentList'
import BankCardBox from '../../components/BankCardBox'
import AddButton from '../../components/AddButton'

const PaymentScreen = () => {
  return (
    <View style={{flex:1,paddingTop:vs(50),paddingHorizontal:s(24),marginBottom:vs(37)}}>
      <View style={{
        flexDirection: 'row',
        alignItems:'center'
      }}><BackButton />
        <Text style={{
          fontSize: s(17),
          color: '#181C2E',
          marginStart:s(12)
        }}>Payment</Text></View>
        <PaymentList/>
        <BankCardBox/>
        <AddButton/>
    </View>

  )
}

export default PaymentScreen

const styles = StyleSheet.create({})