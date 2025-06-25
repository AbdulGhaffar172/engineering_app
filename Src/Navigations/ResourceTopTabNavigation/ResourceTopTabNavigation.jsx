import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import ResourceOverview from '../../Screens/ResourceOverview/ResourceOverview';
import ResourceTasks from '../../Screens/ResourceTasks/ResourceTasks';
import ResourceActivities from '../../Screens/ResourceActivities/ResourceActivities';
import ResourceTimeSheet from '../../Screens/ResourceTimeSheet/ResourceTimeSheet';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';


const Tab = createMaterialTopTabNavigator();

const ResourceTopTabNavigation = () => {
  return (
    <Tab.Navigator
  screenOptions={({ route }) => ({
    tabBarLabel: ({ focused }) => (
      <View style={[styles.tabLabelContainer, focused && styles.activeTab]}>
        <Text style={[styles.tabLabelText, focused && styles.activeText]}>
          {route.name}
        </Text>
      </View>
    ),
    // tabBarScrollEnabled: true,
    tabBarStyle: {
      borderRadius: 40,
      // paddingHorizontal: 10,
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

      <Tab.Screen name='Overview' component={ResourceOverview} />
      <Tab.Screen name='Task' component={ResourceTasks} />
      <Tab.Screen name='Activities' component={ResourceActivities} />
      <Tab.Screen name='Time Sheet' component={ResourceTimeSheet} />
    </Tab.Navigator>
  );
};

export default ResourceTopTabNavigation;

const styles = StyleSheet.create({
  tabLabelContainer: {
    // width: 70,
   
    // paddingHorizontal: 2,
    borderRadius: 20,
    backgroundColor: 'transparent',
  },
  activeTab: {
    paddingVertical: 2,
    alignItems: 'center',
    justifyContent :'center',
    backgroundColor: '#7CAABB',
  },
  tabLabelText: {
    textAlign: 'center',
    color:'black',
  // width: wp('18%'),
  fontSize: hp('1.5%'), // reduce font size slightly
  flexWrap: 'wrap', // allow wrapping
  lineHeight: hp('2.2%'),
  fontFamily: 'Manrope',
  },
  activeText: {
    // width: 70,
    textAlign: 'center',
    width: wp('18%'),
    color: '#fff',
    fontFamily: 'Manrope',
  },
});
