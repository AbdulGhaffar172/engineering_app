import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image, ScrollView } from 'react-native';
import { createDrawerNavigator, DrawerContentScrollView } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import Client from '../../Screens/Client/Client';
import Resources from '../../Screens/Resources/Resources';
import AsyncStorage from '@react-native-async-storage/async-storage';
import BottomTabNavigation from '../BottomTabNavigation/BottomTabNavigation';
import Icon from 'react-native-vector-icons/FontAwesome';
import Projects from '../../Screens/Projects/Projects';
import TimeSheet from '../../Screens/TimeSheet/TimeSheet';
import GeneralSetting from '../../Screens/GeneralSetting/GeneralSetting';
import ChangePassword from '../../Screens/ChangePassword/ChangePassword';
import PrivacyPolicy from '../../Screens/PrivacyPolicy/PrivacyPolicy';
import TermsConditions from '../../Screens/Terms&Conditions/TermsConditions';
import Disclaimer from '../../Screens/Disclaimer/Disclaimer';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import ViewAllTaskScreen from '../../Screens/ViewAllTaskScreens/ViewAllTaskScreen';
import ViewAllActivities from '../../Screens/ViewAllActivities/ViewAllActivities';

const Drawer = createDrawerNavigator();

const CustomDrawerContent = (props) => {
  const navigation = useNavigation();

  return (
    <DrawerContentScrollView {...props} style={styles.drawerContent} showsVerticalScrollIndicator={false}>
      {/* Header Section */}
      <View style={styles.headerContainer}>
        <Image
          source={require('../../Asesst/user.png')} // Replace with your image path
          style={styles.profileImage}
        />
        <View style={{marginLeft: 10}}>
        <Text style={styles.userName}>Muhammad Asad</Text>
        <Text style={styles.loginInfo}>Login 10:45 AM, April 17, 2020</Text>
        </View>
      </View>

      {/* Management Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Management</Text>
        <View style={styles.section2}>
        <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('Client')}>
          <Image source={require('../../Asesst/Clients.png')} style={styles.icon}/>
          <Text style={styles.itemLabel}>Clients</Text>
        </TouchableOpacity>
        <View style={styles.line}>

        </View>
        <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('Resources')}>
          <Image source={require('../../Asesst/Resources.png')} style={{
            // width: 21, 
            width:wp('5.85%'),
            height: 15,
            height:hp('1.96%'),
             marginRight: 15,}}/>
          <Text style={styles.itemLabel}>Resources</Text>
        </TouchableOpacity>
        <View style={styles.line}>

        </View>
          <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('Companies')}>
          <Image source={require('../../Asesst/company.png')} style={{
            // width: 21, 
            width:wp('5.5%'),
            // height: 15,
            height:hp('3.2%'),
             marginRight: 15,}}/>
          <Text style={styles.itemLabel}>Companies</Text>
        </TouchableOpacity>
        <View style={styles.line}>

        </View>
          <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('Leaves')}>
          <Image source={require('../../Asesst/leave.png')} style={{
            // width: 21, 
            width:wp('5.5%'),
            // height: 15,
            height:hp('2.5%'),
             marginRight: 15,}}/>
          <Text style={styles.itemLabel}>Leaves</Text>
        </TouchableOpacity>
        </View>

      </View>

      {/* Reports Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Accounts</Text>
        <View style={styles.section2}>
        <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('Invoices')}>
          <Image source={require('../../Asesst/ProjectReports.png')} style={{
            // width: 18,
            width:wp('4.55%'),
            //  height: 20,
             height:hp('2.5%'),
              marginRight: 15,}}/>
          <Text style={styles.itemLabel}>Invoices</Text>
        </TouchableOpacity>
        <View style={styles.line}></View>
        <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('TimeSheet')}>
          <Image source={require('../../Asesst/TimeSheet.png')} style={{
            // width: 20,
            width:wp('5.5%'),
            // height: 20,
            //  height: 20,
             height:hp('2.65%'),
              marginRight: 15,}}/>
          <Text style={styles.itemLabel}>Time Sheet</Text>
        </TouchableOpacity>
         <View style={styles.line}></View>
        <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('Expenses')}>
          <Image source={require('../../Asesst/Expense.png')} style={{
            // width: 20,
            width:wp('5%'),
            // height: 20,
            //  height: 20,
             height:hp('2.5%'),
              marginRight: 15,}}/>
          <Text style={styles.itemLabel}>Expenses</Text>
        </TouchableOpacity>
        </View>
      </View>

      {/* Settings Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Settings</Text>
        <View style={styles.section2}>
        <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('GeneralSetting')}>
          <Image source={require('../../Asesst/Setting.png')} style={styles.icon}/>
          <Text style={styles.itemLabel}>General Settings</Text>
        </TouchableOpacity>
        <View style={styles.line}></View>
        <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('ChangePassword')}>
          <Image source={require('../../Asesst/Password.png')} style={styles.icon}/>
          <Text style={styles.itemLabel}>Change Password</Text>
        </TouchableOpacity>
        </View>
      </View>

      {/* Terms Of Uses Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Terms Of Uses</Text>
        <View style={styles.section2}>
        <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('PrivacyPolicy')}>
          <Image source={require('../../Asesst/Privacy.png')} style={{
            // width:16,
            width:wp('4.255%'),
            //  height:20,
             height:hp('2.6%'),
              marginRight: 15}}/>
          <Text style={styles.itemLabel}>Privacy Policy</Text>
        </TouchableOpacity>
        <View style={styles.line}></View>
        <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('TermsConditions')}>
          <Image source={require('../../Asesst/Terms&Conditions.png')} style={styles.icon1}/>
          <Text style={styles.itemLabel}>Terms & Conditions</Text>
        </TouchableOpacity>
        <View style={styles.line}></View>
        <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('Disclaimer')}>
          <Image source={require('../../Asesst/Disclaimer.png')} style={styles.icon1}/>
          <Text style={styles.itemLabel}>Disclaimer</Text>
        </TouchableOpacity>
        </View>
      </View>

      {/* Logout Button */}
      <TouchableOpacity
  style={styles.logoutButton}
  onPress={async () => {
    try {
      await AsyncStorage.removeItem('userToken');
      await AsyncStorage.removeItem('userType');
      global.UserToken = null; // clear global token too
      navigation.replace('LoginScreen'); // replace so user can't go back
    } catch (error) {
      console.error('Error during logout:', error);
    }
  }}
>
  <Text style={styles.logoutText}>Logout</Text>
</TouchableOpacity>
    </DrawerContentScrollView>
  );
};

const DrawerNavigation = () => {
  return (
    <Drawer.Navigator
    initialRouteName='BottomTabNavigation'
      screenOptions={{ headerShown: false }}
      drawerContent={(props) => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen name="BottomTabNavigation" component={BottomTabNavigation} />
      <Drawer.Screen name="ViewAllTaskScreen" component={ViewAllTaskScreen} />
      <Drawer.Screen name="ViewAllActivities" component={ViewAllActivities} />
      {/* These are now accessible through the custom drawer content */}
      <Drawer.Screen name="Client" component={Client} options={{ drawerItemStyle: { height: 0 } }} />
      <Drawer.Screen name="Resources" component={Resources} options={{ drawerItemStyle: { height: 0 } }} />
      <Drawer.Screen name="ProjectReports" component={Projects} options={{ drawerItemStyle: { height: 0 } }} />
      <Drawer.Screen name="TimeSheet" component={TimeSheet} options={{ drawerItemStyle: { height: 0 } }} />
      <Drawer.Screen name="GeneralSettings" component={GeneralSetting} options={{ drawerItemStyle: { height: 0 } }} />
      <Drawer.Screen name="ChangePassword" component={ChangePassword} options={{ drawerItemStyle: { height: 0 } }} />
      <Drawer.Screen name="PrivacyPolicy" component={PrivacyPolicy} options={{ drawerItemStyle: { height: 0 } }} />
      <Drawer.Screen name="TermsConditions" component={TermsConditions} options={{ drawerItemStyle: { height: 0 } }} />
      <Drawer.Screen name="Disclaimer" component={Disclaimer} options={{ drawerItemStyle: { height: 0 } }} />
    </Drawer.Navigator>
  );
};

export default DrawerNavigation;

const styles = StyleSheet.create({
  drawerContent: {
    flex: 1,
    backgroundColor:'#F2F2F2'
    // paddingTop: 20,
  },
  headerContainer: {
    // padding: 20,
    marginTop:10,
    paddingLeft:10,
    alignItems: 'center',
    flexDirection:'row',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    alignItems: 'center',
  },
  profileImage: {
    // width: 50,
    width: wp('13%'),
    // height: 50,
    height:hp('6.1%'),
    borderRadius: 25,
    marginBottom: 10,

  },
  userName: {
    // fontSize: 20,
    fontSize:hp('2.47%'),
    fontWeight: '500',
    marginBottom: 5,
    color:'black',
    fontFamily: 'Manrope',
  },
  loginInfo: {
    // fontSize: 10,
    fontSize:hp('1.25%'),
    color: '#777',
    fontWeight: '300',
    fontFamily: 'Manrope',
  },
  section: {
    // paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  sectionTitle: {
    // fontSize: 16,
    fontSize:hp('1.98%'),
    color: '#333',
    fontWeight: '400',
    paddingLeft: 15,
    marginVertical:5,
    fontFamily: 'Manrope',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 15,
  },
  icon: {
    // width: 20,
    width: wp('5.5%'),
    // height: 20,
    height:hp('2.6%'),
    marginRight: 15,
  },
   icon1: {
    // width: 20,
    width: wp('5.5%'),
    // height: 20,
    height:hp('2.63%'),
    marginRight: 15,
  },
  itemLabel: {
    // fontSize: 16,
    fontSize:hp('1.98%'),
    color: '#333',
    fontFamily: 'Manrope',
  },
  logoutButton: {
    backgroundColor: '#FDE8E7', // Example red color
    padding: 15,
    margin: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  logoutText: {
    color: '#C6696A',
    fontWeight: 'bold',
    // fontSize: 16,
    fontSize:hp('1.98%'),
    fontFamily: 'Manrope',
  },
  section2 :{
    backgroundColor:'white', 
    margin:10, 
    borderRadius:10,
     padding:10 },
     line:{
      // width:'100%', 
      // width:wp('100%'),
      // height:1, 
      height:hp('0.2%'),
      backgroundColor:'#F2F2F2'}
});