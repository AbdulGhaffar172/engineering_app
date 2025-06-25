import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import RatesTopTabNavigation from '../../Navigations/RatesTopTabNavigation/RatesTopTabNavigation'

const ProjectRates = () => {
  return (
    <View style={{flex:1, backgroundColor:'white'}}>
      <View style={{flex:1}}>
        <RatesTopTabNavigation/>
      </View>
    </View>
  )
}

export default ProjectRates

const styles = StyleSheet.create({})