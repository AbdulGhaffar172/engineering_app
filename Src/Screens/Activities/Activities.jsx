import { StyleSheet, Text, View, FlatList, ScrollView } from 'react-native'
import React from 'react'
import ResourcesActivities from '../../Components/ResourcesActivities';
const Activities = () => {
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
      {
        id: '6',
        colors: ['#FA8B9F', '#FFDDEB', '#FA8B9F'],
        image: require('../../Asesst/cpu.png'),
        title: 'Asad Khan has started the pipe \ninstallation work',
        timetitle: ' 09:00 AM',
        datetitle: ' 12/12/2022',
        containerColor: '#FFF5E7',
      },
      {
        id: '7',
        colors: ['#B8A1F5', '#E6DBFB', '#AE94F4'],
        image: require('../../Asesst/yield.png'),
        title: 'Asad Khan has started the pipe \ninstallation work',
        timetitle: ' 09:00 AM',
        datetitle: ' 12/12/2022',
        containerColor: '#F8F3FF',
      },
      {
        id: '8',
        colors: ['#8EC7FC', '#D0E9FF', '#8EC7FC'],
        image: require('../../Asesst/covers.png'),
        title: 'Asad Khan has started the pipe \ninstallation work',
        timetitle: ' 09:00 AM',
        datetitle: ' 12/12/2022',
        containerColor: '#F1F8FF',
      },
      {
        id: '9',
        colors: ['#FA8B9F', '#FFDDEB', '#FA8B9F'],
        image: require('../../Asesst/cpu.png'),
        title: 'Asad Khan has started the pipe \ninstallation work',
        timetitle: ' 09:00 AM',
        datetitle: ' 12/12/2022',
        containerColor: '#FFF5E7',
      },
  ];
  return (
    <View style={styles.container}>
      <FlatList
              style={{ marginBottom: 20 }}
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
  )
}

export default Activities

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 10,
    backgroundColor: 'white',
    paddingHorizontal: 20,
    borderBottomEndRadius: 20,
    borderBottomStartRadius: 20
  },
})