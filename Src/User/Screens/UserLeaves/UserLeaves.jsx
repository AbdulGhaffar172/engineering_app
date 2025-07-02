import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import HeaderwTitle from '../../../Components/HeaderwTitle'
import ExpensesComponent from '../../../Components/ExpensesComponent';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Plus from '../../../Components/Plus';
 const Expense = [
    {   
        id: '1',
      title: 'Density Project',
       date: '16/05/2025', 
       company: 'Smart Build Pvt. Ltd.', 
       status: 'Approved', 
       containerColor:'#FFF5E7',
        badgeColor:['#8EC7FC', '#8EC7FC'] 
  },
  {
    id: '2',
    title: 'Density Project',
     date: '16/05/2025', 
     company: 'Smart Build Pvt. Ltd.', 
     status: 'Pending', 
     containerColor:'#FFF5E7',
      badgeColor:['#FA8B9F', '#FA8B9F']
  },
  {
    id: '3',
    title: 'Density Project',
     date: '16/05/2025', 
     company: 'Smart Build Pvt. Ltd.', 
     status: 'Pending', 
     containerColor:'#FFF5E7',
      badgeColor:['#FA8B9F', '#FA8B9F']
  },
  {
    id: '4',
    title: 'Density Project',
     date: '16/05/2025', 
     company: 'Smart Build Pvt. Ltd.', 
     status: 'Rejected', 
     containerColor:'#FFF5E7',
      badgeColor:['#FA3155', '#ED3F5E']
  },
  {
    id: '5',
    title: 'Density Project',
     date: '16/05/2025', 
     company: 'Smart Build Pvt. Ltd.', 
     status: 'Approved', 
     containerColor:'#FFF5E7',
      badgeColor:['#8EC7FC', '#8EC7FC']
  },
  {
    id: '6',
    title: 'Density Project',
     date: '16/05/2025', 
     company: 'Smart Build Pvt. Ltd.', 
     status: 'Approved', 
     containerColor:'#FFF5E7',
      badgeColor:['#8EC7FC', '#8EC7FC']
  },
  {
    id: '7',
    title: 'Density Project',
     date: '16/05/2025', 
     company: 'Smart Build Pvt. Ltd.', 
     status: 'Pending', 
     containerColor:'#FFF5E7',
      badgeColor:['#FA8B9F', '#FA8B9F']
  },
  {
    id: '8',
    title: 'Density Project',
     date: '16/05/2025', 
     company: 'Smart Build Pvt. Ltd.', 
     status: 'Pending', 
     containerColor:'#FFF5E7',
      badgeColor:['#FA8B9F', '#FA8B9F']
  }
]
const UserLeaves = ({navigation}) => {

  return (
    <View style={{flex:1, padding:20}}>
      <HeaderwTitle  title="Leaves" />
      <View style={{marginTop:20, padding:20, height: hp('55%'), backgroundColor:'white', borderRadius:10}}>
               <FlatList
                data={Expense}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                  <ExpensesComponent
                    title={item.title}
                    date={item.date}
                    company={item.company}
                    status={item.status}
                    containerColor={item.containerColor}
                    badgeColor={item.badgeColor}
                    onPress={()=> navigation.navigate('LeavesDetails', {
                      status: item.date
                    })}
                  />
                )}
              />
            </View>
            <View style={{position:'absolute', right:20, bottom:20}}>
                <Plus onPress={() => navigation.navigate('UserAddLeave')}/>
            </View>
    </View>
  )
}

export default UserLeaves

const styles = StyleSheet.create({})