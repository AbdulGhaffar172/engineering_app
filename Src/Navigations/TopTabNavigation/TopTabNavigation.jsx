import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import OverView from '../../Screens/OverView/OverView';
import Task from '../../Screens/Task/Task';
import Notes from '../../Screens/Notes/Notes';
import Activities from '../../Screens/Activities/Activities';
import ReportList from '../../Screens/ReportList/ReportLists';
import ProjectRates from '../../Screens/ProjectRates/ProjectRates';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const Tab = createMaterialTopTabNavigator();

const TopTabNavigation = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarScrollEnabled: true,
        tabBarItemStyle: {
          width: 'auto',
          paddingHorizontal: 4,
          marginHorizontal: 0,
        },
        tabBarLabel: ({ focused }) => (
          <View style={[styles.tabLabelContainer, focused && styles.activeTab]}>
            <Text style={[styles.tabLabelText, focused && styles.activeText]}>
              {route.name}
            </Text>
          </View>
        ),
        tabBarStyle: {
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
      <Tab.Screen name="Overview" component={OverView} />
      <Tab.Screen name="Tasks" component={Task} />
      <Tab.Screen name="Notes" component={Notes} />
      <Tab.Screen name="Activities" component={Activities} />
      <Tab.Screen name="Report List" component={ReportList} />
      <Tab.Screen name="Rates" component={ProjectRates} />
    </Tab.Navigator>
  );
};

export default TopTabNavigation;

const styles = StyleSheet.create({
  tabLabelContainer: {
    // minWidth: 70,
    minWidth: wp('18%'),
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  activeTab: {
    backgroundColor: '#7CAABB',
  },
  tabLabelText: {
    // fontSize: 13,
    fontSize: hp('1.6%'),
    fontWeight: '600',
    color: '#000',
    fontFamily: 'Manrope',
  },
  activeText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: hp('1.6%'),
    fontFamily: 'Manrope',
  },
});
