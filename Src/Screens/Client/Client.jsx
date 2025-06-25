import { FlatList, StyleSheet, Text, TouchableOpacity, View, ScrollView } from 'react-native'
import React from 'react'
import HeaderwTitle from '../../Components/HeaderwTitle';
import ClientComponent from '../../Components/ClientComponent';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const recentlyViewed = [
  {
    id: '1',
    colors: ['#B8A1F5', '#AE94F4'],
    image: require('../../Asesst/resource1.png'),
    title: 'Jacob',
    ranktitle:'Lab inspection',
    subtitle: '221B Baker Street, London',
    containerColor: '#F8F3FF',
  },
  {
    id: '2',
    colors: ['#8EC7FC',  '#8EC7FC'],
    image: require('../../Asesst/resource2.png'),
    title: 'Jacob',
    ranktitle:'Lab inspection',
    subtitle: '221B Baker Street, London',
    containerColor: '#F1F8FF',
  },
 
  {
    id: '4',
    colors: ['#F8CC88',  '#F8CC88'],
    image: require('../../Asesst/resource4.png'),
    title: 'Jacob',
    ranktitle:'Lab inspection',
    subtitle: '221B Baker Street, London',
    containerColor: '#FFF5E7',
  },
  {
    id: '5',
    colors: ['#FA8B9F',  '#FA8B9F'],
    image: require('../../Asesst/resource5.png'),
    title: 'Jacob',
    ranktitle:'Lab inspection',
    subtitle: '221B Baker Street, London',
    containerColor: '#FFF3FC',
  },
  {
    id: '6',
    colors: ['#8EC7FC',  '#8EC7FC'],
    image: require('../../Asesst/resource2.png'),
    title: 'Jacob',
    ranktitle:'Lab inspection',
    subtitle: '221B Baker Street, London',
    containerColor: '#F1F8FF',
  },
  {
    id: '7',
    colors: ['#B8A1F5', '#AE94F4'],
    image: require('../../Asesst/resource1.png'),
    title: 'Jacob',
    ranktitle:'Lab inspection',
    subtitle: '221B Baker Street, London',
    containerColor: '#F8F3FF',
  },

  {
    id: '8',
    colors: ['#8EC7FC',  '#8EC7FC'],
    image: require('../../Asesst/resource5.png'),
    title: 'Jacob',
    ranktitle:'Lab inspection',
    subtitle: '221B Baker Street, London',
    containerColor: '#F1F8FF',
  },
  {
    id: '9',
    colors: ['#B8A1F5', '#AE94F4'],
    image: require('../../Asesst/resource1.png'),
    title: 'Jacob',
    ranktitle:'Lab inspection',
    subtitle: '221B Baker Street, London',
    containerColor: '#F8F3FF',
  }
  
  ];

const Client = ({navigation}) => {
  return (
    <View style={{flex:1, padding:20}}>
    <HeaderwTitle  title={'Client List'}/>
     <View style={styles.container}>
    <View style={styles.textContainer}>   
              <Text style={styles.text}>Clients List</Text> 
            
              </View>
               <View style={{
                // height:'95%',
                height: hp('74%'),
                 }}>
               <FlatList
              data={recentlyViewed}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <ClientComponent
                  onPress={() => navigation.navigate('ClientDetails')}
                  colors={item.colors}
                  image={item.image}
                  title={item.title}
                  ranktitle={item.ranktitle}
                  subtitle={item.subtitle}
                  containerColor={item.containerColor}
                 
                />
              )}
              
            
            />
            {/* <ClientComponent /> */}

               </View>
     </View>
  </View>
)
}

export default Client

const styles = StyleSheet.create({
    container: {
        // width: '100%',
        width: wp('90%'),
        // height:670,
        height: hp('82%'),
        backgroundColor: 'white',
        borderRadius: 20,
        marginTop: 20,
        marginBottom: 15,
        padding: 20,
        elevation: 1,
      },
      textContainer: {
        marginTop: 5,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
      }, 
      text: {
        fontWeight: '500',
        // fontSize: 16,
        fontSize: hp('1.98%'),
        marginBottom: 10,
        color: 'black',
        fontFamily: 'Manrope',
      },
      // button:{
      //   width: '22%',
      //   width: wp('22%'),
      //   height: 20,
      //   flexDirection: 'row',
      //   paddingHorizontal: 5,
      //   paddingVertical:3,
      //   alignItems: 'center',
      //   backgroundColor: '#7CAABB',
      //   borderRadius: 5
      // },
      // text1: {
      //   fontWeight: '500',
      //   fontSize: 10,
      //   color: 'white',
      //   marginLeft: 5,
      //   fontFamily: 'Manrope',
      // }
})