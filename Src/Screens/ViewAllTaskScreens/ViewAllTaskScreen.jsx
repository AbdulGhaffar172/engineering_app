import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import CustomHeader from '../../Components/CustomHeader'
import AddButton from '../../Components/AddButton'
import AntDesign from 'react-native-vector-icons/AntDesign';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import ProjectList from '../../Components/ProjectList';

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
    colors: ['#B8A1F5', '#E6DBFB', '#AE94F4'],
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
    colors: ['#F8CC88', '#FFEED6', '#F8CC88'],
    image: require('../../Asesst/LBR.png'),
    title: 'Lab LBR',
    subtitle: 'Cancel',
    containerColor: '#FFF5E7',
  },
//   {
//     id: '9',
//     colors: ['#FA8B9F', '#FFDDEB', '#FA8B9F'],
//     image: require('../../Asesst/cpu.png'),
//     title: 'Lab CPU (Concrete)',
//     subtitle: 'Pending',
//     containerColor: '#FFF3FC',
//   },
//   {
//     id: '10',
//     colors: ['#8EC7FC', '#D0E9FF', '#8EC7FC'],
//     image: require('../../Asesst/Permeability.png'),
//     title: 'Lab Permeability',
//     subtitle: 'In progress',
//     containerColor: '#F1F8FF',
//   }
];
const ViewAllTaskScreen = ({navigation}) => {
   

  return (
    <View style={{flex:1, padding:20}}>
        <CustomHeader/>
      
      <View style={{flex:1, marginTop:20, backgroundColor:'white', borderRadius:20}}>
        <View style={{ padding:20, flexDirection:'row', justifyContent:'space-between'}}>
            <Text style={styles.text}>
               All Tasks
            </Text>
            <View>
                <AddButton title={'Add New'} icon={<AntDesign name="plus" size={11} color="white" />} 
                onPress={() => navigation.navigate('CreateTask')}/>
            </View>
        </View>
         
      <FlatList 
       style={{ marginBottom: 20, paddingHorizontal: 15 }}
        data={allTasks}
        renderItem={({ item }) =>
             <ProjectList 
        colors={item.colors} 
        image={item.image} 
        title={item.title} 
        subtitle={item.subtitle} 
        containerColor={item.containerColor} 
        />}
        />
      </View>
     
    </View>
  )
}

export default ViewAllTaskScreen

const styles = StyleSheet.create({
    text: {
        fontSize: hp ('2%'),
        fontWeight: '500',
        color: 'black',
        fontFamily: 'Manrope',
        
    }
})