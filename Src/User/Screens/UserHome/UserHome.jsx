import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
} from 'react-native';
import React, { useState, useRef, useEffect } from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Arrowright from 'react-native-vector-icons/AntDesign';
import PieChart from 'react-native-pie-chart';
import { Dropdown } from 'react-native-element-dropdown';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';

import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import Status from '../../../Components/Status';
import Card from '../../../Components/Card';
import ColorContainer from '../../../Components/ColorContainer';
import Activities from '../../../Components/Activities';
const CARD_WIDTH = wp('70%'); // Adjusted for responsive design
// const CARD_WIDTH = 243;
// const SPACING = 10;
const SPACING = wp('2.5%'); // Adjusted for responsive design
const { width: SCREEN_WIDTH } = Dimensions.get('window');

const UserHome = ({ navigation }) => {
const activityListRef = useRef();
const smoothScrollToActivity = (targetIndex) => {
  const ITEM_WIDTH = wp('70%'); // Adjusted for responsive design
  // const ITEM_WIDTH = 270; // Approx width of each activity card
  const OFFSET = ITEM_WIDTH * targetIndex;

  const duration = 500;
  const steps = 10;
  const interval = duration / steps;

  let currentStep = 0;
  const startOffset = activityListRef.current?._listRef?._scrollMetrics?.offset || 0;
  const distance = OFFSET - startOffset;

  const scrollStep = () => {
    if (currentStep > steps) return;
    const x = startOffset + (distance * (currentStep / steps));
    activityListRef.current?.scrollToOffset({ offset: x, animated: false });
    currentStep++;
    setTimeout(scrollStep, interval);
  };

  scrollStep();
};



  useEffect(() => {
  const initialIndex = statusToIndexMap[selectedId] ?? 0;
  scrollToCard(initialIndex);
}, []);
useEffect(() => {
  const timeout = setTimeout(() => {
    smoothScrollToActivity(0); // Scroll to the first item
  }, 300); // Delay ensures list has rendered
  return () => clearTimeout(timeout);
}, []);


  const scrollRef = useRef();
  const [selectedId, setSelectedId] = useState('1');
  const [time, setTime] = useState('Today');

  const statusData = [
    { id: '1', title: 'In Progress', number: 4 },
    { id: '2', title: 'Completed', number: 4 },
    { id: '3', title: 'Pending', number: 4 },
    { id: '4', title: 'New', number: 4 },
  ];

  // 👇 Status ID to card index map
  const statusToIndexMap = {
    '2': 0, // Completed
    '1': 1, // In Progress
    '3': 2, // Pending
    '4': 3, // New
  };

  // 👇 Updated scrollToCard logic to center cards
  const scrollToCard = (index) => {
    const offset = (CARD_WIDTH + SPACING) * index - (SCREEN_WIDTH - CARD_WIDTH) / 2 + 52;
    scrollRef.current?.scrollTo({ x: offset, animated: true });
  };

  const renderItem = ({ item }) => {
    const isActive = item.id === selectedId;

    const handlePress = () => {
      setSelectedId(item.id);
      const cardIndex = statusToIndexMap[item.id] ?? 0;
      scrollToCard(cardIndex);
    };

    return (
      <Status
        title={item.title}
        backgroundColor={isActive ? '#32546E' : '#1212121A'}
        bgcolor={isActive ? '#7CAABB' : '#BEBEBE'}
        onPress={handlePress}
        number={item.number}
      />
    );
  };

  const activties = [
    {
      id: 1,
      title: 'Asad Khan has started the pipe\ninstallation work',
      time: '10:00 AM',
      date: '13/05/2025',
      image: require('../../../Asesst/boy.png'),
    },
    {
      id: 2,
      title: 'Asad Khan has started the pipe\ninstallation work',
      time: '10:00 AM',
      date: '13/05/2025',
      image: require('../../../Asesst/boy.png'),
    },
    {
      id: 3,
      title: 'Asad Khan has started the pipe\ninstallation work',
      time: '10:00 AM',
      date: '13/05/2025',
      image: require('../../../Asesst/boy.png'),
    },
     {
      id: 4,
      title: 'Asad Khan has started the pipe\ninstallation work',
      time: '10:00 AM',
      date: '13/05/2025',
      image: require('../../../Asesst/boy.png'),
    },
  ];

  const local_data = [
    { id: 1, lable: 'Today' },
    { id: 2, lable: 'Weekly' },
    { id: 3, lable: 'Monthly' },
  ];

  const series = [
    { value: 180, color: '#FB99AA' },
    { value: 130, color: '#F7C985' },
    { value: 205, color: '#1EBC83' },
    { value: 123, color: '#E8716C' },
  ];

  return (
    <View style={{ flex: 1, paddingHorizontal: wp('5%'), paddingTop: hp('3%') }}>
      {/* Top Menu */}
      <View style={styles.menu}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity onPress={() => navigation.openDrawer()}>
            <Image source={require('../../../Asesst/Group.png')} style={styles.img} />
          </TouchableOpacity>

          <View style={styles.field}>
            <View style={styles.imgcontainer}>
              <Image source={require('../../../Asesst/image.png')} style={styles.dpfield} />
            </View>
            <Text style={styles.text}>Good Morning, Asad!</Text>
          </View>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity style={styles.searchcontainer}>
            <AntDesign name="search1" size={20} color="black" style={{ alignSelf: 'center' }} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.searchcontainer}>
            <Ionicons name="notifications-outline" size={20} color="black" style={{ alignSelf: 'center' }} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Today Tasks Section */}
      <View style={styles.card}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={styles.todaytext}>Today Tasks</Text>
          <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }} onPress={() => navigation.navigate('UserViewAllTask')}>
            <Text style={styles.viewtext}>View all</Text>
            <TouchableOpacity style={styles.arrowButton}>
              <Arrowright name="arrowright" size={10} color="white" />
            </TouchableOpacity>
          </TouchableOpacity>
        </View>

        <FlatList
          data={statusData}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          extraData={selectedId}
        />

        <ScrollView
          ref={scrollRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContainer}
        >
          
          <Card backgroundColor={'#EAE2FF'}
           About={'Asad Khan has started the pipe\ninstallation work'} 
           percentage={'100'}
           work={'Pipe Installation'}
           date={'13/05/2025'}
           Priority={'High'}
           img={require('../../../Asesst/boy.png')}
           />
          <Card backgroundColor={'#DBEEFF'}
          About={'Asad Khan has started the pipe\ninstallation work'} 
           percentage={'80'}
           work={'Pipe Installation'}
           date={'13/05/2025'}
           Priority={'High'}
           img={require('../../../Asesst/boy.png')} 
          />
          <Card backgroundColor={'#FFE7C2'} 
          About={'Asad Khan has started the pipe\ninstallation work'} 
           percentage={'80'}
           work={'Pipe Installation'}
           date={'13/05/2025'}
           Priority={'High'}
           img={require('../../../Asesst/boy.png')}/>
          <Card backgroundColor={'#FFD3D3'} 
          About={'Asad Khan has started the pipe\ninstallation work'} 
           percentage={'0'}
           work={'Pipe Installation'}
           date={'13/05/2025'}
           Priority={'High'}
           img={require('../../../Asesst/boy.png')}/>
        </ScrollView>
      </View>

      {/* Task Status Pie Chart */}
      <View style={styles.subcontainer}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 5 }}>
          <Text style={styles.tasktext}>Task Status</Text>
          <Dropdown
            style={styles.dropdown}
            showsVerticalScrollIndicator={false}
          
            selectedTextStyle={styles.selectedTextStyle}
            placeholderStyle={styles.placeholderStyle}
            containerStyle={styles.containerStyle}
            itemContainerStyle={styles.itemContainerStyle}
            itemTextStyle={styles.itemTextStyle}
            renderRightIcon={() => <MaterialIcons name="arrow-drop-down" size={20} color="white" style={styles.iconStyle} />}
            iconStyle={styles.iconStyle}
            // maxHeight={100}
                       maxHeight={hp('20%')}

            value={time}
            data={local_data}
            valueField="value"
            labelField="lable"
            placeholder="Today"
            onChange={(e) => setTime(e.value)}
          />
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: -5 }}>
          <PieChart 
          widthAndHeight={100}
          
           series={series} cover={0.48} />
          <View>
          
            <ColorContainer backgroundColor={'#1EBC83'} title={'Processed'} />
            <ColorContainer backgroundColor={'#F7C985'} title={'In progress'} />
            <ColorContainer backgroundColor={'#FB99AA'} title={'Pending'} />
            <ColorContainer backgroundColor={'#E8716C'} title={'Approved'} />
          </View>
        </View>
      </View>

      {/* Activities */}
      <View style={styles.thirdcontainer}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between',  }}>
          <Text style={styles.todaytext}>Activities</Text>
          <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }} onPress={() => navigation.navigate('ViewAllActivities')}>
          
            <Text style={styles.viewtext}>View all</Text>
            <TouchableOpacity style={styles.arrowButton}>
              <Arrowright name="arrowright" size={10} color="white" />
            </TouchableOpacity>
          </TouchableOpacity>
        </View>

     <FlatList
  ref={activityListRef}
  horizontal
  data={activties}
  renderItem={({ item }) => (
    <Activities title={item.title} time={item.time} date={item.date} image={item.image} />
  )}
  keyExtractor={(item) => item.id.toString()}
  showsHorizontalScrollIndicator={false}
  snapToInterval={0} 
  decelerationRate="fast"
  pagingEnabled={false} // Optional, use true if you want strict snapping
  snapToAlignment="center"
  initialScrollIndex={1} // Start from second item
  getItemLayout={(data, index) => ({
    length: 270,
    offset: 270 * index,
    index,
  })}
/>



      </View>
    </View>
  );
};
export default UserHome

const styles = StyleSheet.create({
   scrollContainer: {
    paddingHorizontal: wp('5%'), // Adjust spacing if needed
  },
  img: {
    // width: 20,
    width:wp('5%'),
    // height: 18,
    height: hp('2.5%'),
    resizeMode: 'contain',
  },
  menu: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  field:{
    width:wp('45%'),
    backgroundColor: 'white',
    // height: 30,
    height: hp('3.5%'),
    borderRadius: 20,
    paddingHorizontal: wp('2.5%'),
    // paddingHorizontal: 10,
    // marginLeft:10,
    marginLeft: wp('2.5%'),
    flexDirection: 'row',
    alignItems: 'center',

  },
  imgcontainer:{
    width:wp('6%'),
    // width: 25,
    height: hp('3%'),
    // height: 25,
    backgroundColor: '#F2F2F2',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: wp('2.5%'),
    // marginRight: 10,
    borderWidth: 1, 
    borderColor: '#F2F2F2',
    paddingHorizontal: wp('1%'),
    paddingVertical: hp('1%'),
  },

  dpfield: {
    width:wp('6%'),
    // width: 20,
    height: hp('2.5%'),
    // height: 20,
    borderRadius: 10,
    resizeMode: 'contain',
  
    justifyContent: 'center',
    alignItems: 'center',
  
  },
  text:{
    fontSize:hp('1.5%'),
    // fontSize: 12,
    fontWeight: '600',
    color:'#000000',
    fontFamily: 'Manrope',
  },
  searchcontainer:{
    width: wp('7.7%'),
    // width: 30,
    height: hp('3.7%'),
    // height: 30,
    backgroundColor: 'white',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: wp('3.7%'),
    // marginLeft: 15,
  },
  card:{
    width: wp('90%'), // Adjusted for responsive design'100%',
    // height: 320, 
    height: hp('40%'),
    backgroundColor: 'white',
    borderRadius: 20,
    // marginTop: 10,
    marginTop: hp('2%'),
    // marginBottom:15,
    // marginHorizontal: 10,  // Added marginHorizontal for spacing
    // paddingHorizontal: 20,
    paddingHorizontal: wp('5%'),
    // paddingVertical: 20,
    paddingVertical: hp('2%'),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,
  },
  arrowButton: {
    // width: 14,
    width:wp('4%'),
    // height: 14,
    height:hp('2%'),
    backgroundColor: '#32546E',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: wp('2.5%'),
    // marginLeft: 10,
  },
  todaytext:{
    fontSize: hp('1.96%'),
    // fontSize: 16,
    fontWeight: '500',
    color:'black',
    fontFamily: 'Manrope',
  },
  viewtext:{
    fontSize: hp('1.5%'),
    // fontSize: 12,
    fontWeight: '400',
    color:'black',
    fontFamily: 'Manrope',
  },
  subcontainer:{
    width:wp('90%'),
    height: hp('18%'),
    // height:146,
    backgroundColor: 'white',
    borderRadius: 20,
    marginVertical: hp('1.78%'),
    // marginVertical:15,
    paddingHorizontal: wp('5%'),
    // paddingHorizontal:20,
    
    // paddingVertical: 8,
    paddingVertical: hp('1%'),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,

  },
  dropdown: {
  // paddingHorizontal:27,
    // paddingLeft:50,
  // marginVertical:10,
  
    // height:20,
    height:hp('2.5%'),
    width: wp('15%'),
    // width: 60,
    alignItems:'center',
    justifyContent:'center'
    // bordeBottomColor: 'gray',
    // borderBottomWidth: 0.5,
  },
  placeholderStyle: {
    fontSize:hp('1.25%'),
    // fontSize: 10,
    fontWeight:'400',
    backgroundColor:'#7CAABB',
    borderRadius: 5,
    // height:20,
    height:hp('2.5%'),
    alignItems: 'center',
    justifyContent: 'center',
  
    // width:200,
    color:'white',
//  textAlign:'center',
// paddingLeft:3,
paddingLeft: wp('1.2%'),
//  paddingTop:3,
 paddingTop: hp('0.5%'),
  },
  containerStyle: {
    width:wp('15.2%'),
    // height:61,
    height: hp('7.5%'),
    // marginLeft:50,
    // marginTop:25,
    backgroundColor:'#7CAABB'
  },
  selectedTextStyle: {
    fontSize:hp('1.25%'),
    // fontSize: 10,
    fontWeight:'400',
    // marginLeft: 8,
    backgroundColor:'#7CAABB',
      borderRadius: 5,
    // height:20,
    height:hp('2.5%'),
    // width:200,
    fontFamily: 'Manrope',
    // width:50,
    alignItems: 'center',
    justifyContent: 'center',
    color:'white',

    // paddingLeft:3,
    paddingLeft: wp('1.2%'),
//  paddingTop:3,
 paddingTop: hp('0.5%'),

    

  },  
    iconStyle: {
    position:'absolute',
    right: 0,
  },
  iconSelectedStyle: {
    // width: 40,
 width: wp('10%'),
    // height: 40,
    height: hp('5%'),
    position:'absolute',
  // left: 10,
  },
  inputSearchStyle: {

    // height: 40,
    height: hp('5%'),
    fontSize: hp('1.25%'),
  },
  tasktext:{
    fontSize: hp('1.96%'),
    // fontSize:16,
    fontWeight: '500',
    color:'black',
    marginTop:-10,
    fontFamily: 'Manrope',
  },
  // colorcontainer:{

  //   // marginTop:10,
  //   marginTop: hp('1%'),
  //   width:wp('53%'),
    
  //   // height: 20,
  //   height: hp('2.5%'),
  //   backgroundColor:'white',
  //   flexDirection: 'row',
  //   // alignItems: 'center',
  //   // padding: 10,
  //   justifyContent:'space-between',
  // },
  // color:{
  //   // width:20,
  //   height:20,
  //   backgroundColor:'#1EBC83'
  // },
  // colortext:{
  //   fontSize:12,
  //   fontWeight: '500',
  //   color:'black',
  //   fontFamily: 'Manrope',
  // },
  thirdcontainer:{
    width:wp('90%'),
    // height:115,
    height: hp('14.3%'),
    backgroundColor: 'white',
    borderRadius: 20,
    // marginVertical:10,
    // paddingHorizontal:20,
    paddingHorizontal: wp('5%'),
    // paddingVertical: 8,
    paddingVertical: hp('1%'),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    elevation: 3,

  },
  activitiescontainer:{
    width:wp('100%'),
    // height:65,
    height: hp('8%'),
    backgroundColor:'#DBEEFF',
    // marginVertical:20,
    // marginTop:5,
    marginTop: hp('1%'),
    borderRadius:8,
  },
  image: {
    // width: 50,

    // height: 50,
    borderRadius: 13,
    resizeMode: 'contain',
    // backgroundColor: '#F2F2F2',
    justifyContent: 'center',
    alignItems: 'center',

    // marginLeft: 20,
    marginLeft: wp('5%'),
    // marginTop:10,
  },  
 txt:{

  // fontSize:12,
  fontSize: hp('1.5%'),
  fontWeight: '500',
  color:'black',
 fontFamily: 'Manrope',
  
 },
 txt1:{
  // fontSize:12,
   fontSize: hp('1.5%'),
  fontWeight: '500',
  color:'black',
  // marginLeft: 5,
  fontFamily: 'Manrope',
 },
 txt2:{
  fontSize:10,
  fontSize: hp('1.25%'),
  fontWeight: '500',
  color:'black',
  fontFamily: 'Manrope',
 },
 itemTextStyle:{
  color:'white',
  // fontSize:12,
  fontSize: hp('1.5%'),
  fontWeight: '500',
  // height:20,
  height: hp('2.5%'),
  backgroundColor:'#7CAABB',
  // width:80,
  width: wp('20%'),
  position:'absolute',
  right:20,
  textAlign:'center',
  fontFamily: 'Manrope',
 },
 itemContainerStyle:{
  // backgroundColor:'#7CAABB',
  // width:150,
  width: wp('38%'),
  // height:20,
  height: hp('2.5%'),
  alignItems:'center',
  justifyContent:'center',
  // borderRadius:5
 }


})