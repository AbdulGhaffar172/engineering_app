import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import UserFieldTask from '../../Screens/UserFieldTask/UserFieldTask';
import UserLabTask from '../../Screens/UserLabTask/UserLabTask';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';



const Tab = createMaterialTopTabNavigator();

const UserFieldLabTabNavigation = () => {
  return (
    <Tab.Navigator
    initialRouteName='Field Task'
      screenOptions={({ route }) => ({
        tabBarLabel: ({ focused }) => (
          <View style={[styles.tabLabelContainer, focused && styles.activeTab]}>
            <Text style={[styles.tabLabelText, focused && { color: '#FFFFFF' }]}>
              {route.name}
            </Text>
          </View>
        ),
        tabBarStyle: {
            borderRadius:40,
            // paddingHorizontal:10,
          backgroundColor: '#FFFFFF',
          elevation: 0,
          shadowOpacity: 0,
        },
        tabBarIndicatorStyle: {
          backgroundColor: '#FFFFFF', 
        },
        tabBarPressColor:'#FFFFFF',

      })}
    >
      <Tab.Screen name='Field Task' component={UserFieldTask} />
      <Tab.Screen name='Lab Task' component={UserLabTask} />
      
     
    </Tab.Navigator>
  );
};

export default UserFieldLabTabNavigation;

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
