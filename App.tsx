import 'react-native-reanimated';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import StackNavigation from './Src/Navigations/StackNavigation/StackNavigation'

const App = () => {
  return (
    <GestureHandlerRootView style={{flex:1}}>
    <StackNavigation/>
    </GestureHandlerRootView>
  )
}

export default App

const styles = StyleSheet.create({})