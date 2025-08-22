import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image, ScrollView } from 'react-native';
import { createDrawerNavigator, DrawerContentScrollView } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/FontAwesome';
import UserBottomTabNavigation from '../UserBottomTabNavigation/UserBottomTabNavigation';
import UserProjectReports from '../../Screens/UserProjectReports/UserProjectReports';
import UserTimeSheet from '../../Screens/UserTimeSheet/UserTimeSheet';
import UserGeneralSetting from '../../Screens/UserGeneralSetting/UserGeneralSetting';
import UserChangePassword from '../../Screens/UserChangePassword/UserChangePassword';
import UserPrivacyPolicy from '../../Screens/UserPrivacyPolicy/UserPrivacyPolicy';
import UserTermsCondition from '../../Screens/UserTermsCondition/UserTermsCondition';
import UserDisclaimer from '../../Screens/UserDisclaimer/UserDisclaimer';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import UserViewAllTask from '../../Screens/UserViewAllTask/UserViewAllTask';


const Drawer = createDrawerNavigator();

const CustomDrawerContent = (props) => {
  const navigation = useNavigation();

  return (
    <DrawerContentScrollView {...props} style={styles.drawerContent} showsVerticalScrollIndicator={false}>
      {/* Header Section */}
      <View style={styles.headerContainer}>
        <Image
          source={require('../../../Asesst/user.png')} // Replace with your image path
          style={styles.profileImage}
        />
        <View style={{marginLeft: 10}}>
        <Text style={styles.userName}>Muhammad Asad</Text>
        <Text style={styles.loginInfo}>Login 10:45 AM, April 17, 2020</Text>
        </View>
      </View>

     

      {/* Reports Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Reports</Text>
        <View style={styles.section2}>
        <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('UserProjectReports')}>
          <Image source={require('../../../Asesst/ProjectReports.png')} style={{
            // width: 18, 
            width:wp('4.75%'),
            // height: 20,
            height:hp('2.5%'),
             marginRight: 15,}}/>
          <Text style={styles.itemLabel}>Project Reports</Text>
        </TouchableOpacity>
        <View style={styles.line}></View>
        <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('UserTimeSheet')}>
          <Image source={require('../../../Asesst/TimeSheet.png')} style={{
            // width: 20, 
            width:wp('5.5%'),
            
            // height: 20,
            height:hp('2.65%'),
             marginRight: 15,}}/>
          <Text style={styles.itemLabel}>Time Sheet</Text>
        </TouchableOpacity>
        </View>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Managements</Text>
        <View style={styles.section2}>
        <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('UserExpenses')}>
          <Image source={require('../../../Asesst/Expense.png')} style={{
            // width: 18, 
            width:wp('5%'),
            // height: 20,
            height:hp('2.5%'),
             marginRight: 15,}}/>
          <Text style={styles.itemLabel}>Expenses</Text>
        </TouchableOpacity>
        <View style={styles.line}></View>
        <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('UserLeaves')}>
          <Image source={require('../../../Asesst/leave.png')} style={{
            // width: 20, 
            width:wp('5.5%'),
            
            // height: 20,
            height:hp('2.5%'),
             marginRight: 15,}}/>
          <Text style={styles.itemLabel}>Leave Management</Text>
        </TouchableOpacity>
        </View>
      </View>

      {/* Settings Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Settings</Text>
        <View style={styles.section2}>
        <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('UserGeneralSetting')}>
          <Image source={require('../../../Asesst/Setting.png')} style={styles.icon}/>
          <Text style={styles.itemLabel}>General Settings</Text>
        </TouchableOpacity>
        <View style={styles.line}></View>
        <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('UserChangePassword')}>
          <Image source={require('../../../Asesst/Password.png')} style={styles.icon}/>
          <Text style={styles.itemLabel}>Change Password</Text>
        </TouchableOpacity>
        </View>
      </View>

      {/* Terms Of Uses Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Terms Of Uses</Text>
        <View style={styles.section2}>
        <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('UserPrivacyPolicy')}>
          <Image source={require('../../../Asesst/Privacy.png')} style={{
            // width:16,
            width:wp('4.255%'),
            //  height:20,
             height:hp('2.6%'),
              marginRight: 15}}/>
          <Text style={styles.itemLabel}>Privacy Policy</Text>
        </TouchableOpacity>
        <View style={styles.line}></View>
        <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('UserTermsCondition')}>
          <Image source={require('../../../Asesst/Terms&Conditions.png')} style={styles.icon1}/>
          <Text style={styles.itemLabel}>Terms & Conditions</Text>
        </TouchableOpacity>
        <View style={styles.line}></View>
        <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('UserDisclaimer')}>
          <Image source={require('../../../Asesst/Disclaimer.png')} style={styles.icon1}/>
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

const UserDrawerNavigation = () => {
  return (
    <Drawer.Navigator
    initialRouteName='UserBottomTabNavigation'
      screenOptions={{ headerShown: false }}
      drawerContent={(props) => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen name="UserViewAllTask" component={UserViewAllTask} />
      <Drawer.Screen name="UserBottomTabNavigation" component={UserBottomTabNavigation} />
      {/* These are now accessible through the custom drawer content */}
      
      <Drawer.Screen name="ProjectReports" component={UserProjectReports} options={{ drawerItemStyle: { height: 0 } }} />
      <Drawer.Screen name="TimeSheet" component={UserTimeSheet} options={{ drawerItemStyle: { height: 0 } }} />
      <Drawer.Screen name="GeneralSettings" component={UserGeneralSetting} options={{ drawerItemStyle: { height: 0 } }} />
      <Drawer.Screen name="ChangePassword" component={UserChangePassword} options={{ drawerItemStyle: { height: 0 } }} />
      <Drawer.Screen name="PrivacyPolicy" component={UserPrivacyPolicy} options={{ drawerItemStyle: { height: 0 } }} />
      <Drawer.Screen name="TermsConditions" component={UserTermsCondition} options={{ drawerItemStyle: { height: 0 } }} />
      <Drawer.Screen name="Disclaimer" component={UserDisclaimer} options={{ drawerItemStyle: { height: 0 } }} />
    </Drawer.Navigator>
  );
};

export default UserDrawerNavigation;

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

    // marginTop:90,
    marginTop:hp('11%'),
    borderRadius: 5,
    alignItems: 'center',
    // position: 'absolute',
    // bottom: 0,	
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