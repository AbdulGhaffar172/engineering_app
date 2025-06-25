import React, { useLayoutEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import HeaderwTitle from '../../Components/HeaderwTitle';
import InvoiceInfo from '../InvoiceInfo/InvoiceInfo';
import BillInfo from '../BillInfo/BillInfo';
import InvoicePreview from '../InvoicePreview/InvoicePreview';
import ShippingInfo from '../ShippingInfo/ShippingInfo';
import DetailedInvoice from '../DetailedInvoice/DetailedInvoice';
import AccountDetails from '../AccountDetails/AccountDetails';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const Tab = createMaterialTopTabNavigator();

const InvoiceStepScreen = ({ route, navigation }) => {
const { title } = route.params;
// const title = 'AccountDetails';


useLayoutEffect(() => {
navigation.setOptions({ title });
}, [navigation, title]);

const getComponentByTitle = () => {
switch (title) {
case 'Invoice Info':
return <Tab.Screen name="Invoice" component={InvoiceInfo} />;
case 'Bill Info':
return <Tab.Screen name="Invoice" component={BillInfo} />;
case 'Shipping Info':
return <Tab.Screen name="Invoice" component={ShippingInfo} />;
case 'Detailed Invoice Summary':
return <Tab.Screen name="Invoice" component={DetailedInvoice} />;
case 'Accounts Details':
return <Tab.Screen name="Invoice" component={AccountDetails} />;
default:
return <Tab.Screen name="Invoice" component={InvoiceInfo} />;
}
};

return (
<View style={{ flex: 1, paddingHorizontal: 20 }}>
  <View style={{marginVertical:20}}>
<HeaderwTitle title={title} />
</View>
<Tab.Navigator
initialRouteName="Invoice"
screenOptions={({ route }) => ({
tabBarLabel: ({ focused }) => (
<View style={[styles.tabLabelContainer, focused && styles.activeTab]}>
<Text style={[styles.tabLabelText, focused && styles.activeText]}>
{route.name}
</Text>
</View>
),
tabBarStyle: {
borderRadius: 40,
backgroundColor: '#FFFFFF',
elevation: 0,
shadowOpacity: 0,
},
tabBarIndicatorStyle: {
backgroundColor: 'transparent',
},
})}
>
{getComponentByTitle()}
<Tab.Screen name="Preview" component={InvoicePreview} />
</Tab.Navigator>
</View>
);
};

export default InvoiceStepScreen;

const styles = StyleSheet.create({
tabLabelContainer: {
// width: 70,
width:wp('18%'),
borderRadius: 20,
backgroundColor: '#FFFFFF',

},
activeTab: {
backgroundColor: '#7CAABB',
// width: 140,
width:wp('35%'),
// height: 40,
height:hp('5%'),
borderRadius: 20,
alignItems: 'center',
justifyContent: 'center',
},
tabLabelText: {
// width: 70,
width:wp('18%'),
color: '#000',
fontWeight: '500',
// fontSize: 14,
fontSize:hp('1.75%'),
},
activeText: {
// width: 70,
width:wp('18%'),
color: '#fff',
fontWeight: '500',
// fontSize: 14,
fontSize:hp('1.75%'),
},
});