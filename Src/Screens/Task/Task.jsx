import { StyleSheet, Text, View, FlatList, ScrollView } from 'react-native'
import React from 'react'
import TasksList from '../../Components/TasksList'
import AddButton from '../../Components/AddButton'
import AntDesign from 'react-native-vector-icons/AntDesign';
const Task = ({navigation}) => {
  const data = [
    {
      id: '1',
      colors: ['#F8CC88', '#FFEED6', '#F8CC88'],
      image: require('../../Asesst/LBR.png'),
      title: 'Lab LBR',
      subtitle: 'Cancel',
      containerColor: '#FFF5E7',
    },
    {
      id: '2',
      colors: ['#FA8B9F', '#FFDDEB', '#FA8B9F'],
      image: require('../../Asesst/cpu.png'),
      title: 'Lab CPU (Concrete)',
      subtitle: 'Pending',
      containerColor: '#FFF3FC',
    },
    
    {
      id: '3',
      colors: ['#8EC7FC', '#D0E9FF', '#8EC7FC'],
      image: require('../../Asesst/Permeability.png'),
      title: 'Lab Permeability',
      subtitle: 'In progress',
      containerColor: '#F1F8FF',
    },
    {
      id: '4',
      colors: ['#F8CC88', '#FFEED6', '#F8CC88'],
      image: require('../../Asesst/LBR.png'),
      title: 'Lab LBR',
      subtitle: 'Cancel',
      containerColor: '#FFF5E7',
    },
    {
      id: '5',
      colors: ['#FA8B9F', '#FFDDEB', '#FA8B9F'],
      image: require('../../Asesst/LBR.png'),
      title: 'Lab CPU (Concrete)',
      subtitle: 'Pending',
      containerColor: '#FFF3FC',
    },
    
    {
      id: '6',
      colors: ['#8EC7FC', '#D0E9FF', '#8EC7FC'],
      image: require('../../Asesst/Permeability.png'),
      title: 'Lab Permeability',
      subtitle: 'In progress',
      containerColor: '#F1F8FF',
    },
    {
      id: '7',
      colors: ['#B8A1F5', '#E6DBFB', '#C6A6F2'],
      image: require('../../Asesst/yield.png'),
      title: 'Inspection Welded',
      subtitle: 'In progress',
      containerColor: '#F1F8FF',
    },
    {
      id: '8',
      colors: ['#B8A1F5', '#E6DBFB', '#C6A6F2'],
      image: require('../../Asesst/yield.png'),
      title: 'Inspection Welded',
      subtitle: 'In progress',
      containerColor: '#F1F8FF',
    }
    
  ];
  return (
    <View style={{flex:1, backgroundColor:'white', paddingHorizontal:20, borderBottomEndRadius:20, borderBottomStartRadius:20}}>
    <View style={{marginBottom:15}}>
            <AddButton icon={<AntDesign name="plus" size={10} color="white" />} title={'Add New'} onPress={() => navigation.navigate('CreateTask')}/>
            </View>
            <ScrollView style={{flex:1, marginBottom:20}} showsVerticalScrollIndicator={false}>
 <FlatList
              data={data}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <TasksList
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
  )
}

export default Task

const styles = StyleSheet.create({})