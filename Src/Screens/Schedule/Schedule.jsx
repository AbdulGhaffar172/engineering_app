import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import CustomHeader from '../../Components/CustomHeader'
import FieldLabTabNavigation from '../../Navigations/FieldLabTabNavigation/FieldLabTabNavigation'

const Schedule = () => {
  return (
    <View style={{flex:1, padding:20}}>
      <CustomHeader />
      <View style={{flex:1, marginTop:20}}>
        <FieldLabTabNavigation />
      </View>

    </View>
  )
}

export default Schedule

const styles = StyleSheet.create({})