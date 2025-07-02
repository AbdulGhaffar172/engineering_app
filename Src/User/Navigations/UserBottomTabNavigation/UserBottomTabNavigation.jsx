import React from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Text,
  Image,
} from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Svg, { Path } from 'react-native-svg';
import Icon from 'react-native-vector-icons/Feather';
import Icon1 from 'react-native-vector-icons/MaterialCommunityIcons';
import UserProjects from '../../Screens/UserProjects/UserProjects';
import UserTasks from '../../Screens/UserTasks/UserTasks';
import UserHome from '../../Screens/UserHome/UserHome';
import UserSchedule from '../../Screens/UserSchedule/UserSchedule';
import UserToDoList from '../../Screens/UserToDoList/UserToDoList';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';


const Tab = createBottomTabNavigator();
const { width } = Dimensions.get('window');

// Custom Tab Button
const CustomTabBarButton = ({ iconName, label, onPress, isActive, width, height, marginRight, marginLeft }) => (
  <TouchableOpacity style={[styles.tabButton, { marginRight, marginLeft }]} onPress={onPress}>
    <Image source={isActive ? iconName.active : iconName.inactive} style={[{width:width , height:height}]} />
    <Text style={{ color: isActive ? '#32546E' : 'gray',   fontSize: hp('1.5%') }}>{label}</Text>
  </TouchableOpacity>
);

// Custom Tab Bar
const CustomTabBar = ({ state, navigation }) => {
  const currentRoute = state.routes[state.index].name;
const isHomeActive = currentRoute === 'UserHome';
  return (
    <View style={styles.tabBarWrapper}>
      {/* Background Curve */}
      <Svg
        width={width}
      // height={80}
              height={hp('10%')}
        viewBox={`0 0 ${width} 70`}
        style={styles.curveSvg}
      >
        <Path
  d={`
    M0 150
    C0 0, 0 0, 50 0
    H${(width - 100) / 2}
    C${(width - 100) / 2 + 10} 0, ${(width - 100) / 2 + 15} 35, ${width / 2} 35
    C${(width + 100) / 2 - 15} 35, ${(width + 100) / 2 - 10} 0, ${(width + 100) / 2} 0
    H${width - 50}
    C${width} 0, ${width} 0, ${width} 150
    V70
    H0
    Z
  `}
  fill="#ffffff"
/>

      </Svg>

      {/* Tab Buttons */}
      <View style={styles.tabsContainer}>
        <CustomTabBarButton
          // width={15}
                     width={wp('4%')}  
                   // height={20}
                   height={hp('2.56%')}
          marginLeft={0}
          marginRight={0}
          iconName={{ active: require('../../../Asesst/Projects1.png'), inactive: require('../../../Asesst/Projects2.png') }}
          label="Projects"
          isActive={currentRoute === 'UserProjects'}
          onPress={() => navigation.navigate('UserProjects')}
        />
        <CustomTabBarButton
        //  width={16}
                width={wp('4.3%')}
                 // height={20}
                 height={hp('2.6%')}
          marginLeft={0}
          marginRight={30}
          iconName={{ active: require('../../../Asesst/Tasks1.png'), inactive: require('../../../Asesst/Tasks2.png') }}
          label="Tasks"
          isActive={currentRoute === 'UserTasks'}
          onPress={() => navigation.navigate('UserTasks')}
        />

        {/* Center Floating Home Button */}
        <TouchableOpacity
          onPress={() => navigation.navigate('UserHome')}
          style={[
            styles.floatingButton,
          ]}
        >
          <Image source={isHomeActive ? require('../../../Asesst/Home1.png') : require('../../../Asesst/Home2.png')} style={{
            // width:40 ,
             width:wp('10.8%'),
            //  height:40,
             height:hp('5%'),
             }} />
        </TouchableOpacity>

        <CustomTabBarButton
            //  width={20}
                     width={wp('5.2%')}
                    // height={20}
                    height={hp('2.5%')}
                    // marginLeft={30}
                    marginLeft={wp('2.7%')}
          marginRight={0}
          iconName={{ active: require('../../../Asesst/Schedule1.png'), inactive: require('../../../Asesst/Schedule2.png') }}
          label="Schedule"
          isActive={currentRoute === 'UserSchedule'}
          onPress={() => navigation.navigate('UserSchedule')}
        />
        <CustomTabBarButton
          //  width={17}
                     width={wp('4.65%')}
                    // height={20}
                    height={hp('2.6%')}
          marginLeft={0}
          marginRight={0}
          iconName={{ active: require('../../../Asesst/Report1.png'), inactive: require('../../../Asesst/Report2.png') }}
          label="To do List"
          isActive={currentRoute === 'UserToDoList'}
          onPress={() => navigation.navigate('UserToDoList')}
        />
      </View>
    </View>
  );
};

// Bottom Tab Navigator
const UserBottomTabNavigation = () => {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <CustomTabBar {...props} />}
      initialRouteName='UserHome'
    >
      <Tab.Screen name="UserProjects" component={UserProjects} />
      <Tab.Screen name="UserTasks" component={UserTasks} />
      <Tab.Screen name="UserHome" component={UserHome} />
      <Tab.Screen name="UserSchedule" component={UserSchedule} />
      <Tab.Screen name="UserToDoList" component={UserToDoList} />
    </Tab.Navigator>
  );
};

// Styles
const styles = StyleSheet.create({
  tabBarWrapper: {
    position: 'absolute',
    bottom: 0,
    width: wp('100%'),
    // height: 80,
    height: hp('9.8%'),
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    backgroundColor: 'transparent',
  },
  curveSvg: {
    position: 'absolute',
    bottom: 0,
  },
  tabsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  // height: 80,
    height: hp('9.8%'),
  },
  tabButton: {
    justifyContent: 'center',
    alignItems: 'center',
    width: width / 5,
  },
  floatingButton: {
    position: 'absolute',
    bottom: 50,
    left: width / 2 - 30,
   // width: 60,
    width: wp('15.4%'),
    // height: 60,
    height: hp('7.5%'),
    borderRadius: 30,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  floatingInner: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabIcon:{
    // width:15,
    // height:20
  }
});

export default UserBottomTabNavigation;
