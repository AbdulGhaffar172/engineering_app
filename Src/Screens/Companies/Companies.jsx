import { StyleSheet, Text, TextInput, View, ScrollView, FlatList, TouchableOpacity } from 'react-native'
import React from 'react'
import AntDesign from 'react-native-vector-icons/AntDesign';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import HeaderwTitle from '../../Components/HeaderwTitle';
import CompaniesList from '../../Components/CompaniesList';
const recentlyViewed = [
  {
    id: '1',
    colors: ['#B8A1F5', '#AE94F4'],
    image: require('../../Asesst/resource1.png'),
    title: 'Deatrick Engineering Association',
    subtitle: 'A NADIC Company',
    containerColor: '#F8F3FF',
    projectcount: '2'
  },
  {
    id: '2',
    colors: ['#8EC7FC', '#8EC7FC'],
    image: require('../../Asesst/resource2.png'),
    title: 'Deatrick Engineering Association',
    subtitle: 'A NADIC Company',
    containerColor: '#F1F8FF',
    projectcount: '2'
  },
  {
    id: '3',
    colors: ['#F8CC88','#F8CC88'],
    image: require('../../Asesst/resource3.png'),
    title: 'Deatrick Engineering Association',
    subtitle: 'A NADIC Company',
    containerColor: '#FFF5E7',
    projectcount: '2'
  },
  {
    id: '4',
    colors: ['#FA8B9F',  '#FA8B9F'],
    image: require('../../Asesst/resource4.png'),
    title: 'Deatrick Engineering Association',
    subtitle: 'A NADIC Company',
    containerColor: '#FFF3FC',
    projectcount: '2'
  },
  {
    id: '5',
    colors: ['#8EC7FC', '#8EC7FC'],
    image: require('../../Asesst/resource5.png'),
    title: 'Deatrick Engineering Association',
    subtitle: 'A NADIC Company',
    containerColor: '#F1F8FF',
    projectcount: '2'
  },
  {
    id: '6',
    colors: ['#B8A1F5', '#AE94F4'],
    image: require('../../Asesst/resource1.png'),
    title: 'Deatrick Engineering Association',
    subtitle: 'A NADIC Company',
    containerColor: '#F8F3FF',
    projectcount: '2'
  },
  {
    id: '7',
    colors: ['#8EC7FC', '#8EC7FC'],
    image: require('../../Asesst/resource2.png'),
    title: 'Deatrick Engineering Association',
    subtitle: 'A NADIC Company',
    containerColor: '#F1F8FF',
    projectcount: '2'
  },
  {
    id: '8',
    colors: ['#B8A1F5', '#AE94F4'],
    image: require('../../Asesst/resource3.png'),
    title: 'Deatrick Engineering Association',
    subtitle: 'A NADIC Company',
    containerColor: '#F8F3FF',
    projectcount: '2'
  },
  {
    id: '9',
    colors: ['#8EC7FC', '#8EC7FC'],
    image: require('../../Asesst/resource4.png'),
    title: 'Deatrick Engineering Association',
    subtitle: 'A NADIC Company',
    containerColor: '#F1F8FF',
    projectcount: '2'
  },
  {
    id: '10',
    colors: ['#B8A1F5', '#AE94F4'],
    image: require('../../Asesst/resource5.png'),
    title: 'Deatrick Engineering Association',
    subtitle: 'A NADIC Company',
    containerColor: '#F8F3FF',
    projectcount: '2'
  }

];

const Companies = ({navigation}) => {
  return (
    <View style={{ flex: 1,
    // paddingHorizontal:20,
    paddingHorizontal: wp('5%'),
    // paddingVertical:20,
    paddingVertical: hp('2.5%')
    }}>
      <HeaderwTitle title="Companies list" />
      <View style={styles.searchcontainer}>
      <TextInput  placeholder='Search' placeholderTextColor={'#00000080'} style={styles.searchfield}/>
      <TouchableOpacity style={styles.searchicon}>
      <AntDesign name="search1" size={20} color="black" />
      </TouchableOpacity>
      </View>
      <View style={styles.container}>
        
        <View style={{
              // height:300,
              height: hp('65%'),
              
            }} >
            <FlatList
              data={recentlyViewed}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <CompaniesList
                  onPress={() => navigation.navigate('CompanyProjects')}
                  key={item.id}
                  colors={item.colors}
                  image={item.image}
                  title={item.title}
                  subtitle={item.subtitle}
                  Projectcount={item.projectcount}
                  containerColor={item.containerColor}
                />
              )}
            />
            </View>
        </View>
        </View>
  )
}

export default Companies

const styles = StyleSheet.create({
    container: {
    width: wp('90%'),
    // height:560,
    height: hp('70.2%'),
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
  },
  searchcontainer: {
    width: '100%',
    height: hp('6.5%'),
    backgroundColor: '#F3F3F3',
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    // paddingHorizontal: 15,
    justifyContent:'space-between',
    marginTop:15
  },
  searchicon: {
    position: 'absolute',
    right: 1,
    backgroundColor: 'white',
    borderRadius: 20,
    // height: 40,
    height: hp('5%'),
    // width: 40,
    width: wp('10.2%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchfield: {
    // width: '100%',
    width: wp('75%'),
    // height: 40,
    height: hp('5%'),
    backgroundColor: 'white',
    borderRadius: 20,
    paddingHorizontal: 15,
    // marginBottom: 15,
    // fontSize: 14,
    fontSize: hp('1.75%'),
    fontWeight: '400',
    fontFamily: 'Manrope',
    color: 'black',
  },

})