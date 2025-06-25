import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import AllInvoices from '../../Screens/AllInvoices/AllInvoices';
import OpenInvoices from '../../Screens/OpenInvoices/OpenInvoices';
import PaidInvoices from '../../Screens/PaidInvoices/PaidInvoices';
import PartiallyPaidInvoices from '../../Screens/PartiallyPaidInvoices/PartiallyPaidInvoices';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';



const Tab = createMaterialTopTabNavigator();

const InvoicesTopTabNavigation = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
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
        tabBarScrollEnabled: true,
        tabBarStyle: {
            borderRadius:40,
            // paddingHorizontal:10,
          backgroundColor: '#FFFFFF',
          elevation: 0, // removes shadow on Android
          shadowOpacity: 0, // removes shadow on iOS
        },
        tabBarIndicatorStyle: {
          backgroundColor: '#FFFFFF', // hide the default underline
        },
        tabBarPressColor: '#FFFFFF',
      })}
    >
      <Tab.Screen name='All' component={AllInvoices} />
      <Tab.Screen name='Open' component={OpenInvoices} />
      <Tab.Screen name='Paid' component={PaidInvoices} />
      <Tab.Screen name='Partially Paid' component={PartiallyPaidInvoices} />
    </Tab.Navigator>
  );
};

export default InvoicesTopTabNavigation;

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
