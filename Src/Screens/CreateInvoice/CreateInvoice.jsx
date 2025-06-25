import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import HeaderwTitle from '../../Components/HeaderwTitle'
import InvoicesTopTabNavigation from '../../Navigations/InvoicesTopTabNavigation/InvoicesTopTabNavigation'
import CreateInvoiceTopTabNavigation from '../../Navigations/CreateInvoiceTopTabNavigation/CreateInvoiceTopTabNavigation'

const CreateInvoice = () => {
  return (
    <View style={{flex:1, padding:20}}>
      <HeaderwTitle title="Create Invoice" />
      <View style={{flex:1, marginVertical:20}}>
      <CreateInvoiceTopTabNavigation/>
      </View>
    </View>
  )
}

export default CreateInvoice

const styles = StyleSheet.create({})