import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import FieldTask from '../../Screens/FieldTask/FieldTask';
import LabTask from '../../Screens/LabTask/LabTask';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';


const Tab = createMaterialTopTabNavigator();

const FieldLabTabNavigation = () => {
  return (
    <Tab.Navigator
    initialRouteName='Field Task'
      screenOptions={({ route }) => ({
          lazy: true, 
        tabBarLabel: ({ focused }) => (
          <View style={[styles.tabLabelContainer, focused && styles.activeTab]}>
             <Text style={[styles.tabLabelText, focused && { color: '#FFFFFF' }]}>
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
      <Tab.Screen name='Field Task' component={FieldTask} />
      <Tab.Screen name='Lab Task' component={LabTask} />
      
     
    </Tab.Navigator>
  );
};

export default FieldLabTabNavigation;

const styles = StyleSheet.create({
  tabLabelContainer: {
    // width: 70,
    width: wp('18%'),
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
  },
  activeTab: {
    backgroundColor: '#32546E',
    // width: 140,
    width: wp('35%'),
    // height: 40,
    height: hp('5%'),
    borderRadius: 20,
    alignItems: 'center',
    justifyContent:'center'
  },
  tabLabelText: {
    // width:70,
    width: wp('18%'),
    color: '#000',
    fontWeight: '500',
    // fontSize: 14,
    fontSize: hp('1.75%'),
    fontFamily: 'Manrope',
  },

});
