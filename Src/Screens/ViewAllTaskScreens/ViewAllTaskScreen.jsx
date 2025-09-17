import { FlatList, StyleSheet, Text, View, ActivityIndicator } from 'react-native'
import React, { useState, useCallback } from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import CustomHeader from '../../Components/CustomHeader'
import AddButton from '../../Components/AddButton'
import AntDesign from 'react-native-vector-icons/AntDesign';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import ProjectList from '../../Components/ProjectList';
import APIS from '../../lib/API';
const ViewAllTaskScreen = () => {
  const navigation = useNavigation();
   const [tasks, setTasks] = useState([]);
     const [loading, setLoading] = useState(true);
   
     const GetTasks = async () => {
       try {
         const response = await fetch(APIS.tasks, {
           method: "GET",
           headers: {
             Authorization: `Bearer ${global.UserToken}`,
             Accept: "application/json",
           },
         });
   
         const result = await response.json();
         console.warn("✅ Tasks API Response:", result);
   
         if (result?.data) {
           setTasks(result.data);
         } else {
           setTasks([]);
         }
       } catch (error) {
         console.warn("❌ Error fetching tasks:", error);
       } finally {
         setLoading(false);
       }
     };
   
     useFocusEffect(
       useCallback(() => {
         GetTasks();  // 🔄 fetch whenever screen is focused
       }, [])
     );

      const getTaskConfig = (item) => {
    switch (item.status) {
      case 0:
        return {
          subtitle: "New Task",
          colors: ["#B8A1F5", "#E6DBFB"],
          containerColor: "#F8F3FF",
        };
      case 1:
        return {
          subtitle: "Review",
          colors: ["#F8CC88", "#FFE7BD"],
          containerColor: "#FFF5E7",
        };
      case 2:
        return {
          subtitle: "Completed",
          colors: ["#8EC7FC", "#D0E9FF"],
          containerColor: "#F1F8FF",
        };
      case 3:
        return {
          subtitle: "Pending",
          colors: ["#FA8B9F", "#FFD6DC"],
          containerColor: "#FFF3FC",
        };
      default:
        return {
          subtitle: "Status Of Task Not Provided",
          colors: ["#CCCCCC", "#EEEEEE"],
          containerColor: "#F5F5F5",
        };
    }
  };

  return (
    <View style={{flex:1, padding:20, }}>
        <CustomHeader/>
      
      <View style={{flex:1, marginTop:20, backgroundColor:'white', borderRadius:20, paddingHorizontal:14}}>
        <View style={{ padding:15, flexDirection:'row', justifyContent:'space-between'}}>
            <Text style={styles.text}>
               All Tasks
            </Text>
            <View>
                <AddButton title={'Add New'} icon={<AntDesign name="plus" size={11} color="white" />} 
                onPress={() => navigation.navigate('CreateTask')}/>
            </View>
        </View>
          {loading ? (
                       <ActivityIndicator size="small" color="#7B61FF" style={{ marginVertical: 20 }} />
                     ) : (
      <FlatList
                  data={tasks}
                  keyExtractor={(item) => item.id.toString()}
                  showsVerticalScrollIndicator={false}
                  renderItem={({ item }) => {
                    const { subtitle, colors, containerColor } = getTaskConfig(item);
                    return (
                      <ProjectList
                        onPress={() => navigation.navigate('TaskDetails', { task: item })}
                        colors={colors}
                        // image={item.image_url || require('../../Asesst/covers.png')}
                        title={item.title}
                        subtitle={subtitle}
                        containerColor={containerColor}
                      />
                    );
                  }}
                />
)}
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