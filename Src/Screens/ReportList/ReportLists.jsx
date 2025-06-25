import { StyleSheet, Text, View, FlatList } from 'react-native'
import React from 'react'
import ReportList from '../../Components/ReportList';
const ReportLists = () => {
  const recentlyViewed = [
    {
      id: '1',
      colors: ['#8EC7FC', '#D0E9FF', '#8EC7FC'],
      image: require('../../Asesst/covers.png'),
      reportName: 'Specialty Testing',
      projectName: 'Lab Sieve',
      createdBy: 'Alfie',
      containerColor: '#F1F8FF',
    },
    {
      id: '2',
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
      colors: ['#B8A1F5', '#E6DBFB', '#C6A6F2'],
      image: require('../../Asesst/yield.png'),
      reportName: 'Inspection Welded',
      projectName: 'Lab inspection',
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
    {
      id: '9',
      colors: ['#F8CC88', '#FFEED6', '#F8CC88'],
      image: require('../../Asesst/LBR.png'),
      reportName: 'Lab Carbonate Content',
      projectName: 'Lab Sieve',
      createdBy: 'William',
      containerColor: '#FFF5E7',
    },
    {
      id: '10',
      colors: ['#FA8B9F', '#FFDDEB', '#FA8B9F'],
      image: require('../../Asesst/cpu.png'),
      reportName: 'Inspection -Masonry Inspection',
      projectName: 'Lab inspection',
      createdBy: 'Oliver',
      containerColor: '#FFF3FC',
    },
    
  ];
  return (
    <View style={{ flex: 1, backgroundColor: 'white', paddingHorizontal: 20, borderBottomEndRadius: 20, borderBottomStartRadius: 20 }}>
      
      <View style={{ marginVertical: 20 }}>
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

                 </View>
    </View>
  )
}

export default ReportLists

const styles = StyleSheet.create({})