import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import CustomHeader from '../../Components/CustomHeader'
import AddButton from '../../Components/AddButton'
import AntDesign from 'react-native-vector-icons/AntDesign';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import ResourcesActivities from '../../Components/ResourcesActivities';
const ViewAllActivities = () => {
    const allTasks = [
    {
        id: '1',
        colors: ['#B8A1F5', '#E6DBFB', '#AE94F4'],
        image: require('../../Asesst/yield.png'),
        title: 'Asad Khan has started the pipe  \ninstallation work',
        timetitle: ' 09:00 AM',
        datetitle: ' 12/12/2022',
        containerColor: '#F8F3FF',
      },
      {
        id: '2',
        colors: ['#8EC7FC', '#D0E9FF', '#8EC7FC'],
        image: require('../../Asesst/covers.png'),
        title: 'Asad Khan has started the pipe \ninstallation work',
        timetitle: ' 09:00 AM',
        datetitle: ' 12/12/2022',
        containerColor: '#F1F8FF',
      },
      {
        id: '3',
        colors: ['#FA8B9F', '#FFDDEB', '#FA8B9F'],
        image: require('../../Asesst/cpu.png'),
        title: 'Asad Khan has started the pipe \ninstallation work',
        timetitle: ' 09:00 AM',
        datetitle: ' 12/12/2022',
        containerColor: '#FFF5E7',
      },
      {
        id: '4',
        colors: ['#B8A1F5', '#E6DBFB', '#AE94F4'],
        image: require('../../Asesst/yield.png'),
        title: 'Asad Khan has started the pipe \ninstallation work',
        timetitle: ' 09:00 AM',
        datetitle: ' 12/12/2022',
        containerColor: '#F8F3FF',
      },
      {
        id: '5',
        colors: ['#8EC7FC', '#D0E9FF', '#8EC7FC'],
        image: require('../../Asesst/covers.png'),
        title: 'Asad Khan has started the pipe \ninstallation work',
        timetitle: ' 09:00 AM',
        datetitle: ' 12/12/2022',
        containerColor: '#F1F8FF',
      },
    //   {
    //     id: '6',
    //     colors: ['#FA8B9F', '#FFDDEB', '#FA8B9F'],
    //     image: require('../../Asesst/cpu.png'),
    //     title: 'Asad Khan has started the pipe \ninstallation work',
    //     timetitle: ' 09:00 AM',
    //     datetitle: ' 12/12/2022',
    //     containerColor: '#FFF5E7',
    //   },
    //   {
    //     id: '7',
    //     colors: ['#B8A1F5', '#E6DBFB', '#AE94F4'],
    //     image: require('../../Asesst/yield.png'),
    //     title: 'Asad Khan has started the pipe \ninstallation work',
    //     timetitle: ' 09:00 AM',
    //     datetitle: ' 12/12/2022',
    //     containerColor: '#F8F3FF',
    //   },
    //   {
    //     id: '8',
    //     colors: ['#8EC7FC', '#D0E9FF', '#8EC7FC'],
    //     image: require('../../Asesst/covers.png'),
    //     title: 'Asad Khan has started the pipe \ninstallation work',
    //     timetitle: ' 09:00 AM',
    //     datetitle: ' 12/12/2022',
    //     containerColor: '#F1F8FF',
    //   },
    //   {
    //     id: '9',
    //     colors: ['#FA8B9F', '#FFDDEB', '#FA8B9F'],
    //     image: require('../../Asesst/cpu.png'),
    //     title: 'Asad Khan has started the pipe \ninstallation work',
    //     timetitle: ' 09:00 AM',
    //     datetitle: ' 12/12/2022',
    //     containerColor: '#FFF5E7',
    //   },
  ];

  return (
    <View style={{flex:1, padding:20}}>
      <View>
        <CustomHeader/>
      </View>
      <View style={{flex:1, marginTop:20, backgroundColor:'white', borderRadius:20}}>
        <View style={{ padding:20, flexDirection:'row', justifyContent:'space-between'}}>
            <Text style={styles.text}>
               All Activities
            </Text>
            {/* <View>
                <AddButton title={'Add More'} icon={<AntDesign name="plus" size={15} color="white" />}/>
            </View> */}
        </View>
         
     <FlatList
              style={{ marginBottom: 20, paddingHorizontal: 20 }}
              data={allTasks}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <ResourcesActivities
                  colors={item.colors}
                  image={item.image}
                  title={item.title}
                  timetitle={item.timetitle}
                  datetitle={item.datetitle}
            
                  containerColor={item.containerColor}
                />
              )}
            />
      </View>
     
    </View>
  )
}

export default ViewAllActivities

const styles = StyleSheet.create({
    text: {
        fontSize: hp ('2%'),
        fontWeight: '500',
        color: 'black',
        fontFamily: 'Manrope',
        
    }
})