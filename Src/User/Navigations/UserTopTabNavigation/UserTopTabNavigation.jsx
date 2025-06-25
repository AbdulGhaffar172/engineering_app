import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import UserProjectOverView from '../../Screens/UserProjectOverView/UserProjectOverView';
import UserProjectTasks from '../../Screens/UserProjectTasks/UserProjectTasks';
import UserProjectNotes from '../../Screens/UserProjectNotes/UserProjectNotes';
import UserProjectActivities from '../../Screens/UserProjectActivities/UserProjectActivities';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';


const Tab = createMaterialTopTabNavigator();

const UserTopTabNavigation = () => {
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
        tabBarStyle: {
          // width:'100%',
          width:wp('89%'),
            borderRadius:40,
            paddingHorizontal:3,
          backgroundColor: '#FFFFFF',
          elevation: 0, // removes shadow on Android
          shadowOpacity: 0, // removes shadow on iOS
        },
        tabBarIndicatorStyle: {
          backgroundColor: '#FFFFFF', // hide the default underline
        },
        tabBarPressColor:'#FFFFFF',
      })}
    >
      <Tab.Screen name='Overview' component={UserProjectOverView} />
      <Tab.Screen name='Tasks' component={UserProjectTasks} />
      <Tab.Screen name='Notes' component={UserProjectNotes} />
      <Tab.Screen name='Activities' component={UserProjectActivities} />
      
    </Tab.Navigator>
  );
};

export default UserTopTabNavigation;

const styles = StyleSheet.create({
  tabLabelContainer: {
    // width: 60,
    // height:20,
    height:hp('2.5%'),
    
    borderRadius: 20,
    backgroundColor: 'transparent',
    // justifyContent:'center',
    alignItems:'center',
  },
  activeTab: {
    backgroundColor: '#7CAABB',
    paddingHorizontal:5,
    // width: 70,
    // height:24,
    height:hp('3%'),
    borderRadius: 20,
    alignItems: 'center',
    justifyContent:'center'
  },
  tabLabelText: {
    textAlign: 'center',
    // justifyContent:'center',
    // textTransform: 'capitalize',
    // width:60,
    width: wp('17%'),
    color: '#000',
    fontWeight: '600',
    // fontSize: 14,
    fontSize:hp('1.75%'),
    fontFamily: 'Manrope',
  },
  activeText: {
    // width: 60,
    width: wp('17%'),
 fontWeight: '600',
    // fontSize: 14,
    fontSize:hp('1.75%'),
    color: '#fff',
    fontFamily: 'Manrope',
  },
});
