import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import CustomHeader from '../../../Components/CustomHeader';
import TodoListComponent from '../../../Components/TodoListComponent';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
const recentlyViewed = [
    {
      id: '1', 
      title: 'Soil Density Test  Highway 21',
      subtitle: 'Today',
      maintitle: 'inspection',
      chatboxtitle: '3',
      containerColor: '#F8F3FF',
    },
    {
      id: '2',
      title: 'Soil Density Test Highway 21',
      subtitle: 'Today',
      maintitle: 'inspection',
      chatboxtitle: '3',
      containerColor: '#F1F8FF',
    },
   
    {
      id: '4',
      title: 'Soil Density Test  Highway 21',
      subtitle: 'Today',
      maintitle: 'inspection',
      chatboxtitle: '3',
      containerColor: '#FFF5E7',
    },
    {
      id: '5',
      title: 'Soil Density Test  Highway 21',
      subtitle: 'Today',
      maintitle: 'inspection',
      chatboxtitle: '3',
      containerColor: '#FFF3FC',
    },
    {
      id: '6',
      title: 'Soil Density Test  Highway 21',
      subtitle: 'Today',
      maintitle: 'inspection',
      chatboxtitle: '3',
      containerColor: '#F1F8FF',
    },
    {
      id: '7',
      title: 'Soil Density Test  Highway 21',
      subtitle: 'Today',
      maintitle: 'inspection',
      chatboxtitle: '3',
      containerColor: '#F8F3FF',
    },
  
   
    
    ];

const ReportListScreen = () => {
  return (
    <View style={{flex:1, padding:20}}>
        
      <CustomHeader />
       <View style={styles.container}>
      <View style={styles.textContainer}>   
                <Text style={styles.text}>To do List</Text> 
                </View>
                 <View style={{
                  // height:'98%',
                  height: hp('67.8%'),
                  }}>
                 <FlatList
              data={recentlyViewed}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                
                <TodoListComponent
                  title={item.title}
                  subtitle={item.subtitle}
                  thirdtitle={item.maintitle}
                  chatboxtitle={item.chatboxtitle}
                  containerColor={item.containerColor}
                 
                />
              )}
              
            
            />

                 </View>
       </View>
    </View>
  )
}

export default ReportListScreen

const styles = StyleSheet.create({
    container: {
        // width: '100%',
        width: wp('90%'),
        // height:600,
        height: hp('74.5%'),
        backgroundColor: 'white',
        borderRadius: 20,
        marginTop: 20,
        marginBottom: 15,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: {
          width: 0,
          height: 1,
        },
        shadowOpacity: 0.22,
        shadowRadius: 2.22,
        elevation: 1,
      },
      
      text: {
        fontWeight: '500',
        // fontSize: 16,
        fontSize: hp('1.98%'),
        color: 'black',
        fontFamily: 'Manrope',
        // marginBottom: 10,
      },
})