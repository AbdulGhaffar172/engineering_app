import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import FieldTask from '../../Screens/FieldTask/FieldTask';
import LabTask from '../../Screens/LabTask/LabTask';
import ProfessionalServices from '../../Screens/ProfessionalServices/ProfessionalServices';
import FieldServices from '../../Screens/FieldServices/FieldServices';

import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
const Tab = createMaterialTopTabNavigator();

const ServicesTopTabNavigation = () => {
  return (
    <Tab.Navigator
    initialRouteName='Professional Services'
      screenOptions={({ route }) => ({
        tabBarLabel: ({ focused }) => (
          <View style={[styles.tabLabelContainer, focused && styles.activeTab]}>
            <Text style={[styles.tabLabelText, focused && styles.activeText]} >
              {route.name}
            </Text>
          </View>
        ),
        tabBarStyle: {
            borderRadius:40,
            // height:44,
          backgroundColor: '#FFFFFF',
          elevation: 0,
          shadowOpacity: 0,
        },
        tabBarIndicatorStyle: {
          backgroundColor: '#FFFFFF', 
        },
        tabBarPressColor: '#FFFFFF',
      })}
    >
      <Tab.Screen name='Professional Services' component={ProfessionalServices} />
      <Tab.Screen name='Field Services' component={FieldServices} />
      
     
    </Tab.Navigator>
  );
};

export default ServicesTopTabNavigation;

const styles = StyleSheet.create({
  tabLabelContainer: {
    // width: 150,
    width: wp('40%'),
    
    // height:'100%',
    height: hp('5%'),
    borderRadius: 20,
    backgroundColor: '#F2F2F2',

    alignItems: 'center',
    justifyContent:'center'
  },
  activeTab: {
    backgroundColor: '#7CAABB',
     // width: 150,
    width: wp('40%'),
    
    // height:'100%',
    height: hp('5%'),
    borderRadius: 20,
    alignItems: 'center',
    justifyContent:'center'
  },
  tabLabelText: {
    // width:140,
    color: '#000',
    fontWeight: '500',
    // fontSize: 14,
    fontSize:hp('1.75%'),
    fontFamily: 'Manrope',
  },

  activeText: {
    // width: 140,
      // fontSize: 14,
    fontSize:hp('1.75%'),
   
    color: '#fff',
    fontFamily: 'Manrope',
  },

});
