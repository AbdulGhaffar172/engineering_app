import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import HeaderwTitle from '../../Components/HeaderwTitle'
import InvoicesTopTabNavigation from '../../Navigations/InvoicesTopTabNavigation/InvoicesTopTabNavigation'

const Invoices = ({navigation}) => {
  return (
    <View style={{flex:1, padding:20}}>
      <HeaderwTitle title="Invoices List" />
      <View style={{flex:1, backgroundColor:'white', borderRadius:20, marginTop:20}}>
        <InvoicesTopTabNavigation/>
      </View>
    </View>
  )
}

export default Invoices

const styles = StyleSheet.create({})