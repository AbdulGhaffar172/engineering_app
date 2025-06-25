import { FlatList, StyleSheet, Text, View, ScrollView } from 'react-native'
import React from 'react'
import CustomHeader from '../../Components/CustomHeader'
import ReportList from '../../Components/ReportList';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const recentlyViewed = [
  {
    id: '1',
    colors: ['#B8A1F5', '#E6DBFB', '#AE94F4'],
    image: require('../../Asesst/yield.png'),
    reportName: 'Inspection Fastening',
    projectName: 'Lab inspection',
    createdBy: 'Oliver',
    containerColor: '#F8F3FF',
  },
  {
    id: '2',
    colors: ['#8EC7FC', '#D0E9FF', '#8EC7FC'],
    image: require('../../Asesst/covers.png'),
    reportName: 'Specialty Testing',
    projectName: 'Lab Sieve',
    createdBy: 'Alfie',
    containerColor: '#F1F8FF',
  },
  {
    id: '3',
    colors: ['#F8CC88', '#FFEED6', '#F8CC88'],
    image: require('../../Asesst/LBR.png'),
    reportName: 'Lab Carbonate Content',
    projectName: 'Lab Sieve',
    createdBy: 'William',
    containerColor: '#FFF5E7',
  },
  {
    id: '4',
    colors: ['#FA8B9F', '#FFDDEB', '#FA8B9F'],
    image: require('../../Asesst/cpu.png'),
    reportName: 'Inspection -Masonry Inspection',
    projectName: 'Lab inspection',
    createdBy: 'Oliver',
    containerColor: '#FFF3FC',
  },
  {
    id: '5',
    colors: ['#8EC7FC', '#D0E9FF', '#8EC7FC'],
    image: require('../../Asesst/Permeability.png'),
    reportName: 'Concrete Compressive Strength',
    projectName: 'Lab Sieve',
    createdBy: 'Oliver',
    containerColor: '#F1F8FF',
  },
  {
    id: '6',
    colors: ['#B8A1F5', '#E6DBFB', '#AE94F4'],
    image: require('../../Asesst/yield.png'),
    reportName: 'Inspection Framing',
    projectName: 'Lab Sieve',
    createdBy: 'Oliver',
    containerColor: '#F8F3FF',
  },
  {
    id: '7',
    colors: ['#8EC7FC', '#D0E9FF', '#8EC7FC'],
    image: require('../../Asesst/covers.png'),
    reportName: 'Inspection Fastening',
    projectName: 'Lab Sieve',
    createdBy: 'Oliver',
    containerColor: '#F1F8FF',
  },
  {
    id: '8',
    colors: ['#B8A1F5', '#E6DBFB', '#AE94F4'],
    image: require('../../Asesst/yield.png'),
    reportName: 'Inspection Fastening',
    projectName: 'Lab Sieve',
    createdBy: 'Oliver',
    containerColor: '#F8F3FF',
  },
  
  
];

const Reports = () => {
  return (
    <View style={{flex:1, padding:20}}>
      <CustomHeader />
       <View style={styles.container}>
      <View style={styles.textContainer}>   
                <Text style={styles.text}>Reports List</Text> 
                </View>
                 <ScrollView style={{marginBottom:10}} showsVerticalScrollIndicator={false} >
                 <FlatList
  data={recentlyViewed}
  keyExtractor={(item) => item.id}
  showsVerticalScrollIndicator={false}
  renderItem={({ item }) => (
    <ReportList
      colors={item.colors}
      image={item.image}
      reportName={item.reportName}
      projectName={item.projectName}
      createdBy={item.createdBy}
      containerColor={item.containerColor}
    />
  )}
/>
</ScrollView>
       </View>
    </View>
  )
}

export default Reports

const styles = StyleSheet.create({
    container: {
        // width: '100%',
        width: wp('90%'),
        // height:600,
        height: hp('73.5%'),
        backgroundColor: 'white',
        borderRadius: 20,
        marginTop: 15,
        marginBottom: 15,
        paddingHorizontal: 15,
        paddingTop:10,
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 1,
        },
        shadowOpacity: 0.22,
        shadowRadius: 2.22,
        elevation: 1,
      },
      textContainer: {
        // marginTop: 5,
      }, 
      text: {
        fontWeight: '500',
        // fontSize: 16,
        fontSize: wp('4.1%'),
        marginTop:10,
        marginBottom: 15,
        color: 'black',
        fontFamily: 'Manrope',
      },
})