import { StyleSheet, Text, View, FlatList } from 'react-native'
import React from 'react'
import TasksList from '../../Components/TasksList'
import AddButton from '../../Components/AddButton'
import AntDesign from 'react-native-vector-icons/AntDesign';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import { ScrollView } from 'react-native-gesture-handler';
const ResourceTasks = ({navigation}) => {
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
      colors: ['#F8CC88', '#FFEED6', '#F8CC88'],
      image: require('../../Asesst/LBR.png'),
      title: 'Lab LBR',
      subtitle: 'Cancel',
      containerColor: '#FFF5E7',
    },
    {
      id: '8',
      colors: ['#FA8B9F', '#FFDDEB', '#FA8B9F'],
      image: require('../../Asesst/LBR.png'),
      title: 'Lab CPU (Concrete)',
      subtitle: 'Pending',
      containerColor: '#FFF3FC',
    }
    
  ];
  return (
    <View style={{flex:1, backgroundColor:'white', paddingHorizontal:20, borderBottomEndRadius:20, borderBottomStartRadius:20}}>
    <View style={{marginBottom:15}}>
            <AddButton icon={<AntDesign name="plus" size={10} color="white" />} title={'Add New'} onPress={() => navigation.navigate('CreateTask')}/>
            </View>
            <View style={{
              //  height:'89%', 
               maxHeight:hp('60%'),
              //  marginBottom:20
               }} >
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
            </View>
            </View>
  )
}

export default ResourceTasks

const styles = StyleSheet.create({})