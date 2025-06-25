import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import Invoice from '../../Screens/Invoice/Invoice';
import InvoicePreview from '../../Screens/InvoicePreview/InvoicePreview';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';



const Tab = createMaterialTopTabNavigator();

const CreateInvoiceTopTabNavigation = () => {
  return (
    <Tab.Navigator
    initialRouteName='Invoice'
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
      <Tab.Screen name='Invoice' component={Invoice} />
      <Tab.Screen name='Preview' component={InvoicePreview} />
      
     
    </Tab.Navigator>
  );
};

export default CreateInvoiceTopTabNavigation;

const styles = StyleSheet.create({
  tabLabelContainer: {
    // width: 70,
    width: wp('18%'),
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
  },
  activeTab: {
    backgroundColor: '#7CAABB',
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
    fontSize:hp('1.75%'),
    fontFamily: 'Manrope',
  },
  activeText: {
    // width: 70,
    width: wp('14%'),
    color: '#fff',
    fontWeight: '500',
    // fontSize: 14,
    fontSize:hp('1.75%'),
    fontFamily: 'Manrope',
  },

});
