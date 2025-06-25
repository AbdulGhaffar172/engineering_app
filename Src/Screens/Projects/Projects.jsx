import { StyleSheet, Text, View, FlatList, ScrollView } from 'react-native'
import React from 'react'
import CustomHeader from '../../Components/CustomHeader';
import ProjectList from '../../Components/ProjectList';
import Plus from '../../Components/Plus';
import { useNavigation } from '@react-navigation/native';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const recentlyViewed = [
  {
    id: '1',
    colors: ['#B8A1F5', '#E6DBFB', '#AE94F4'],
    image: require('../../Asesst/yield.png'),
    title: 'Inspection Welded',
    subtitle: 'New Task',
    containerColor: '#F8F3FF',
  },
  {
    id: '2',
    colors: ['#8EC7FC', '#D0E9FF', '#8EC7FC'],
    image: require('../../Asesst/covers.png'),
    title: 'Inspection Covers',
    subtitle: 'Completed',
    containerColor: '#F1F8FF',
  },
  {
    id: '3',
    colors: ['#F8CC88', '#FFEED6', '#F8CC88'],
    image: require('../../Asesst/LBR.png'),
    title: 'Lab LBR',
    subtitle: 'Cancel',
    containerColor: '#FFF5E7',
  },
  {
    id: '4',
    colors: ['#FA8B9F', '#FFDDEB', '#FA8B9F'],
    image: require('../../Asesst/cpu.png'),
    title: 'Lab CPU (Concrete)',
    subtitle: 'Pending',
    containerColor: '#FFF3FC',
  }
];

const allTasks = [
  {
    id: '3',
    colors: ['#F8CC88', '#FFEED6', '#F8CC88'],
    image: require('../../Asesst/LBR.png'),
    title: 'Lab LBR',
    subtitle: 'Cancel',
    containerColor: '#FFF5E7',
  },
  {
    id: '4',
    colors: ['#FA8B9F', '#FFDDEB', '#FA8B9F'],
    image: require('../../Asesst/cpu.png'),
    title: 'Lab CPU (Concrete)',
    subtitle: 'Pending',
    containerColor: '#FFF3FC',
  },
  {
    id: '5',
    colors: ['#8EC7FC', '#D0E9FF', '#8EC7FC'],
    image: require('../../Asesst/Permeability.png'),
    title: 'Lab Permeability',
    subtitle: 'In progress',
    containerColor: '#F1F8FF',
  },
  {
    id: '6',
    colors: ['#B8A1F5', '#E6DBFB', '#C6A6F2'],
    image: require('../../Asesst/yield.png'),
    title: 'Inspection Welded',
    subtitle: 'New Task',
    containerColor: '#F8F3FF',
  },
  {
    id: '7',
    colors: ['#8EC7FC', '#D0E9FF', '#8EC7FC'],
    image: require('../../Asesst/covers.png'),
    title: 'Inspection Covers',
    subtitle: 'Completed',
    containerColor: '#F1F8FF',
  },
  {
    id: '8',
    colors: ['#FA8B9F', '#FFDDEB', '#FA8B9F'],
    image: require('../../Asesst/cpu.png'),
    title: 'Lab CPU (Concrete)',
    subtitle: 'Pending',
    containerColor: '#FFF3FC',
  }
];
const Projects = () => {
  const navigation = useNavigation();
  return (
    <View style={{ flex: 1,
    // paddingHorizontal:20,
    paddingHorizontal: wp('5%'),
    // paddingVertical:20,
    paddingVertical: hp('2.5%')
    }}>
      <CustomHeader />
      <View style={styles.container}>
        <View style={styles.textContainer}>
          <Text style={styles.text}>Projects List</Text>
          <Text style={styles.text1}>Recently Viewed</Text>

          <View style={{ marginTop: 10 }}>
            <ScrollView style={{
              // height:150,
            height: hp('18.54%'),

            }} showsVerticalScrollIndicator={false}>
            {recentlyViewed.map((item) => (
              <ProjectList
                onPress={() => navigation.navigate('ProjectDetails')}
                key={item.id}
                colors={item.colors}
                image={item.image}
                title={item.title}
                subtitle={item.subtitle}
                containerColor={item.containerColor}
              />
            ))}
            </ScrollView>
            <Text style={{marginBottom:15, color:'black', fontFamily: 'Manrope', 
              fontSize: wp('3.1%') , marginTop:5
              }}>All Projects</Text>
            <ScrollView style={{
              // height:300,
              height: hp('37%'),
              
            }} showsVerticalScrollIndicator={false}>
            <FlatList
              data={allTasks}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <ProjectList
                  onPress={() => navigation.navigate('ProjectDetails')}
                  key={item.id}
                  colors={item.colors}
                  image={item.image}
                  title={item.title}
                  subtitle={item.subtitle}
                  containerColor={item.containerColor}
                />
              )}
            />
            </ScrollView>
          </View>
        </View>
      </View>
      <View style={styles.pluscontainer}>
          <Plus onPress={() => navigation.navigate('CreateProject')}/>
        </View>
    </View>
  );
};

export default Projects;

const styles = StyleSheet.create({
  container: {
    width: wp('90%'),
    // height:560,
    height: hp('69.2%'),
    backgroundColor: 'white',
    borderRadius: 20,
    marginTop: 20,
    marginBottom: 15,
    padding: 15,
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
    marginBottom: 10,
    color: 'black',
    fontFamily: 'Manrope',
  },
  text1: {
    fontWeight: '400',
    // fontSize: 12,
    fontSize: wp('3.1%'),
    // marginBottom: 10,
    color: 'black',
    fontFamily: 'Manrope',
  },
  pluscontainer: {
    // width: 40,
    width: wp('10.49%'),
    // height: 40,
    height: hp('5.2%'),
    alignSelf: 'flex-end',
    
  },
});