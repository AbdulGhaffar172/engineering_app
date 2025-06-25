import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import CustomHeader from '../../../Components/CustomHeader'
import UserFieldLabTabNavigation from '../../Navigations/UserFieldLabTabNavigation/UserFieldLabTabNavigation'

const Schedule = () => {
  return (
    <View style={{flex:1, padding:20}}>
        
      <CustomHeader />
      <View style={{flex:1, marginTop:20}}>
        <UserFieldLabTabNavigation />
      </View>

    </View>
  )
}

export default Schedule

const styles = StyleSheet.create({})