import { StyleSheet, Text, View, TouchableOpacity, Image, FlatList, ScrollView } from 'react-native';
import React from 'react';
import Antdesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import ResourcesList from '../../../Components/ResourcesList';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import ProjectList from '../../../Components/ProjectList';


const UserProjectOverView = ({navigation}) => {
  const recentlyViewed = [
    {
      id: '1',
      colors: ['#FA8B9F', '#FA8B9F'],
      image: require('../../../Asesst/resource1.png'),
      title: 'Jack',
      subtitle: 'Civil Engineer',
      containerColor: '#FFF3FC',
    },
    {
      id: '2',
      colors: ['#8EC7FC', '#8EC7FC'],
      image: require('../../../Asesst/resource2.png'),
      title: 'Teddy',
      subtitle: 'Welder',
      containerColor: '#F1F8FF',
    },
  ];

  return (
    <View style={styles.container}>
      {/* Description Section */}
      <View style={styles.infoBox}>
        <Text style={styles.heading}>Description</Text>
        <Text style={styles.bodyText}>
          The process of examining welded joints to ensure they meet quality and safety standards.
        </Text>
      </View>

      {/* Client's Info Section */}
      <View style={styles.infoBox1}>
        <Text style={styles.heading1}>Client's Info</Text>
        <View style={styles.infoRow}>
          {/* <Antdesign name="user" size={15} color="black" /> */}
          <Image source={require('../../../Asesst/Client.png')} style={{
           // width: 12, 
                       width: wp('3.15%'),
                       // height: 12,
                       height: hp('1.5%'),
              marginRight: 5}}/>
          <Text style={styles.infoLabel}>Client Name:</Text>
          <Text style={styles.infoValue}>John</Text>
        </View>
        <View style={styles.infoRow}>
          {/* <Antdesign name="user" size={15} color="black" /> */}
          <Image source={require('../../../Asesst/Phone.png')} style={{
            // width: 9,
                         width: wp('2.3%'),
                       //  height: 12,
                        height: hp('1.5%'),
             marginRight: 7}}/>
          <Text style={styles.infoLabel1}>Contact number:</Text>
          <Text style={styles.infoValue}>+923407001729</Text>
        </View>
      </View>

      {/* Location Section */}
      <View style={styles.locationBox}>
        <Text style={styles.locationLabel}>Location:</Text>
        <Text style={styles.locationText}>
          221B Baker Street, London NW1 6XE, United Kingdom
        </Text>
        <View >
          {/* <Text style={styles.editText}>Open map</Text> */}
        </View>
      </View>

      {/* Attachment Section */}
      <View style={styles.thirdContainer}>
        <View style={styles.titleContainer}>
          <Text style={styles.subtitle}>Attachment</Text>
          {/* <Feather name="plus" size={12} color="black" /> */}
        </View>

        <View style={styles.attachmentContainer}>
          <View style={styles.leftContainer}>
            <Image source={require('../../../Asesst/pdf.png')} style={styles.pdfImage} />
            <View>
              <Text style={styles.pdfName}>Majid Raffique.pdf</Text>
              <Text style={styles.pdfDate}>Added 8 Jan 2025</Text>
            </View>
          </View>
          <Entypo name="dots-three-vertical" size={10} color="black" />
        </View>
      </View>
      <View style={styles.resourcesHeader}>
        <Text style={styles.resourceTitle}>Resources</Text>
        <View style={{flexDirection: 'row', alignItems: 'center',justifyContent:'space-between'}}>
        {/* <TouchableOpacity style={styles.addBtn}>
          <Antdesign name="plus" size={10} color="white" />
          <Text style={styles.addText}>Add New</Text>
        </TouchableOpacity> */}
        {/* <View style={styles.viewAll}>
          <Text style={styles.viewAllText}>View All</Text>

          <View style={styles.arrowContainer}>
            <Antdesign name="arrowright" size={10} color="white" />
          </View>
          </View> */}
        </View>
      </View>
      <View style={{
        paddingHorizontal: 20,
        // height:'27%',
        height:hp('27%'),
      }
        } >
        <FlatList
          data={recentlyViewed}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
          
          <ProjectList
            onPress={() => {}}
            key={item.id}
            colors={item.colors}
            image={item.image}
            title={item.title}
            subtitle={item.subtitle}
            containerColor={item.containerColor}
          />
          )}/>
        {/* <ResourcesList colors={['#8EC7FC', '#8EC7FC']} 
      image={require('../../Asesst/resource2.png')}
      title= 'Teddy'
      subtitle='Welder'
      containerColor= '#F1F8FF'/> */}
        </View>
    </View>
  );
};

export default UserProjectOverView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderBottomEndRadius:20, 
    borderBottomStartRadius:20
  },
  infoBox: {
    paddingHorizontal: 15,
    paddingVertical: 15,
    backgroundColor: '#F2F2F2',
    marginHorizontal: 20,
    borderRadius: 15,
    marginVertical: 5,
  },
  infoBox1: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#F2F2F2',
    marginHorizontal: 20,
    borderRadius: 15,
    marginVertical: 5,
  },
  heading: {
    // fontSize: 12,
    fontSize: hp('1.5%'),
    fontWeight: '500',
    color: 'black',
    marginBottom: 5,
    fontFamily: 'Manrope',
  },
   heading1: {
    // fontSize: 14,
    fontSize: hp('1.5%'),
    fontWeight: '500',
    color: 'black',
    marginBottom: 5,
    fontFamily: 'Manrope',
  },
  bodyText: {
    // fontSize: 10,
    fontSize: hp('1.25%'),
    fontWeight: '400',
    color: 'black',
    fontFamily: 'Manrope',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 3,
  },
  infoLabel: {
    // fontSize: 12,
    fontSize: hp('1.5%'),
    fontWeight: '500',
    color: 'black',
    marginHorizontal: 5,
    fontFamily: 'Manrope',
  },
  infoLabel1: {
    // fontSize: 10,
    fontSize: hp('1.25%'),
    fontWeight: '500',
    color: 'black',
    marginHorizontal: 5,
    fontFamily: 'Manrope',
  },
  infoValue: {
    // fontSize: 10,
    fontSize: hp('1.25%'),
    fontWeight:'400',
    color: '#00000080',
    fontFamily: 'Manrope',
  },
  locationBox: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: '#F2F2F2',
    marginHorizontal: 20,
    borderRadius: 15,
    marginVertical: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  locationLabel: {
    // fontSize: 12,
    fontSize: hp('1.5%'),
    fontWeight: '500',
    color: 'black',
    marginVertical: 10,
    fontFamily: 'Manrope',
  },
  locationText: {
    // fontSize: 10,
    fontSize: hp('1.25%'),
    fontWeight: '400',
    color: 'black',
    // width: '55%',
    width: hp('19.7%'),
    marginLeft:15,
    fontFamily: 'Manrope',
  },
  edit: {
    backgroundColor: '#7CAABB',
    padding: 4,
    paddingHorizontal: 5,
    borderRadius: 5,
     // height:20,
    height: hp('2.7%'),
    // width: 56,
    width: wp('15%'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  editText: {
    color: 'white',
    // fontSize: 10,
    fontSize: hp('1.25%'),
    fontWeight:'500',
    fontFamily: 'Manrope',
  },
  thirdContainer: {
    // width: '90%',
    backgroundColor: '#F2F2F2',
    borderRadius: 20,
    marginHorizontal: 20,
    marginVertical: 5,
    padding: 10,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  titleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  subtitle: {
    // fontSize: 12,
    fontSize: hp('1.5%'),
    fontWeight: '500',
    color: 'black',
    fontFamily: 'Manrope',
  },
  attachmentContainer: {
    // width:186,
    width: '66%',
    // height: 40,
    backgroundColor: 'white',
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 7,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pdfImage: {
    // width: 15,
    width: wp('3.8%'),
    // height: 20,
    height: hp('2.5%'),
    resizeMode: 'contain',
  },
  pdfName: {
     // fontSize: 10,
    fontSize: hp('1.25%'),
    fontWeight: '400',
    color: 'black',
    marginLeft: 20,
    fontFamily: 'Manrope',
  },
  pdfDate: {
       // fontSize: 8,
    fontSize: hp('1.1%'),
    fontWeight: '400',
    color: '#00000080',
    marginLeft: 20,
    fontFamily: 'Manrope',
  },
  resourcesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginVertical: 10,
  },
  resourceTitle: {
    color: 'black',
    // fontSize: 12,
    fontSize: hp('1.5%'),
    fontWeight:'500',
    fontFamily: 'Manrope',
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#7CAABB',
    padding: 3,
    marginTop: 3,
    borderRadius: 5,
    marginRight: 10,
  },
  addText: {
    color: 'white',
    marginLeft: 3,
    // fontSize:10,
    fontSize: hp('1.25%'),
    fontWeight:'500',
    fontFamily: 'Manrope',
  },
  viewAll: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  viewAllText: {
    color: 'black',
    // fontSize: 12,
    fontSize: hp('1.5%'),
    fontWeight:'400',
    marginRight: 5,
    fontFamily: 'Manrope',
  },
  arrowContainer: {
     // width: 14,
    width: wp('3.7%'),
    // height: 14,
    height: hp('1.7%'),
    borderRadius: 7,
    backgroundColor: '#32546E',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
