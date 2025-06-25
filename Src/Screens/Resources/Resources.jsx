import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Modal,
  TextInput,
  Image,
} from 'react-native';
import React, { useState } from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';
import HeaderwTitle from '../../Components/HeaderwTitle';
import ResourcesList from '../../Components/ResourcesList';
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';

const allResources = [
  {
    id: '1',
    colors: ['#FA8B9F', '#FA8B9F'],
    image: require('../../Asesst/resource1.png'),
    title: 'Jack',
    subtitle: 'Civil Engineer',
    containerColor: '#FFF3FC',
  },
  {
    id: '2',
    colors: ['#8EC7FC', '#8EC7FC'],
    image: require('../../Asesst/resource2.png'),
    title: 'Teddy',
    subtitle: 'Welder',
    containerColor: '#F1F8FF',
  },
  {
    id: '3',
    colors: ['#8EC7FC', '#8EC7FC'],
    image: require('../../Asesst/resource3.png'),
    title: 'Alexander',
    subtitle: 'Plumber',
    containerColor: '#F1F8FF',
  },
  {
    id: '4',
    colors: ['#F8CC88', '#F8CC88'],
    image: require('../../Asesst/resource4.png'),
    title: 'Edward',
    subtitle: 'AC Cleaner',
    containerColor: '#FFF5E7',
  },
];

const Resources = ({ navigation }) => {
  const [resources, setResources] = useState(allResources.slice(0, 3)); // Show initial 3
  const [modalVisible2, setModalVisible2] = useState(false);
  const [selected, setSelected] = useState(null);

  const handleAddResource = () => {
    if (selected && !resources.find(r => r.id === selected.id)) {
      setResources([...resources, selected]);
    }
    setModalVisible2(false);
    setSelected(null);
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <HeaderwTitle title={'Resources list'} />
      <View style={styles.container}>
        <View style={styles.textContainer}>
          <Text style={styles.text}>Resources</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('AddNewResource')}
          >
            <AntDesign name="plus" size={10} color="white" />
            <Text style={styles.text1}>Add New</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={resources}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <ResourcesList
              onPress={() => navigation.navigate('Resource')}
              colors={item.colors}
              image={item.image}
              title={item.title}
              subtitle={item.subtitle}
              containerColor={item.containerColor}
              onEdit={() => console.log('Edit')}
              onDelete={() =>
                setResources(resources.filter(r => r.id !== item.id))
              }
            />
          )}
        />
      </View>

      {/* Modal to Add Resource */}
      <Modal
        visible={modalVisible2}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible2(false)}
      >
        <View style={styles.modalWrapper}>
          <View style={styles.modalContent1}>
            <View style={styles.modalHeader}>
              <TouchableOpacity
                onPress={() => setModalVisible2(false)}
                style={styles.iconButton}
              >
                <AntDesign name="arrowleft" size={15} color="black" />
              </TouchableOpacity>
              <Text style={styles.modalTitle}>Add Resources</Text>
              <TouchableOpacity style={styles.iconButton} onPress={() => setModalVisible2(false)}>
                <Text style={styles.skipText}>Skip</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.searchSection}>
              <TextInput
                placeholder="Search here"
                placeholderTextColor="#00000080"
                style={styles.searchInput}
              />
              <TouchableOpacity style={styles.iconButton}>
                <AntDesign name="search1" size={15} color="black" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconButton}>
                <Entypo name="dots-three-vertical" size={15} color="black" />
              </TouchableOpacity>
            </View>

            <FlatList
              data={allResources}
              keyExtractor={item => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.selectItem,
                    selected?.id === item.id && styles.selectedItem,
                  ]}
                  onPress={() => setSelected(item)}
                >
                  <Image source={item.image} style={styles.resourceImage} />
                  <View>
                    <Text style={styles.selectText}>{item.title}</Text>
                    <Text style={styles.selectSub}>{item.subtitle}</Text>
                  </View>
                </TouchableOpacity>
              )}
            />

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setModalVisible2(false)}
              >
                <Text style={styles.closeButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={handleAddResource}
              >
                <Text style={styles.closeButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default Resources;

const styles = StyleSheet.create({
  container: {
    // width: '100%',
    width: wp('90%'),
    backgroundColor: 'white',
    borderRadius: 20,
    marginTop: 20,
    padding: 20,
    elevation: 1,
    flex: 1,
  },
  textContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  text: {
    fontWeight: '500',
    // fontSize: 16,
    fontSize: hp('1.98%'),
    color: 'black',
    fontFamily: 'Manrope',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#7CAABB',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 5,
  },
  text1: {
    marginLeft: 5,
    fontWeight: '500',
    // fontSize: 10,
    fontSize: hp('1.25%'),
    color: 'white',
    fontFamily: 'Manrope',
  },
  modalWrapper: {
    flex: 1,
    backgroundColor: '#00000050',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  modalContent1: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    // width: '90%',
    width: wp('90%'),
    // maxHeight: '90%',
    maxHeight: hp('90%'),
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  modalTitle: {
    // fontSize: 16,
    fontSize: hp('1.98%'),
    fontWeight: '600',
    color: 'black',
  },
  skipText: {
    // fontSize: 12,
    fontSize: hp('1.25%'),
    fontWeight: '400',

    color: 'black',
  },
  iconButton: {
    marginLeft: 5,
    padding: 6,
    borderRadius: 20,
    backgroundColor: '#F2F2F2',
  },
  searchSection: {
    flexDirection: 'row',
    alignItems: 'center',
    // width: wp('70%'),
    marginBottom: 10,
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#F2F2F2',
    borderRadius: 20,
    paddingHorizontal: 15,
    fontSize: hp('1.5%'),
    // height: 35,
    height: hp('4.3%'),
    marginRight: 10,
    color: 'black',
  },
  selectItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    marginBottom: 5,
    borderRadius: 10,
    backgroundColor: '#F2F2F2',
  },
  selectedItem: {
    backgroundColor: '#CDEFFF',
  },
  selectText: {
    // fontSize: 14,
    fontSize: hp('1.75%'),
    fontWeight: '600',
    color: 'black',
  },
  selectSub: {
    marginTop: 5,
    // fontSize: 10,
    fontSize: hp('1.25%'),
    color: 'gray',
    // color: '#00000000',
  },
  resourceImage: {
    // width: 35,
    width: wp('9%'),
    // height: 35,
    height: hp('4.3%'),
    borderRadius: 20,
    marginRight: 10,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  closeButton: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    backgroundColor: '#7CAABB',
    borderRadius: 8,
  },
  closeButtonText: {
    // fontSize: 16,
    fontSize: hp('1.98%'),
    color: 'white',
    fontWeight: '600',
  },
});
