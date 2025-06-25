import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import DrawerNavigation from '../../Navigations/DrawerNavigation/DrawerNavigation';


const ParentScreen = ({navigation}) => {
  return (
    <DrawerNavigation navigation={navigation}/>
  );
};

export default ParentScreen

const styles = StyleSheet.create({})