import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Modal,
  FlatList,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {Dropdown} from 'react-native-element-dropdown';
import Plus from '../../Components/Plus';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import APIS from '../../lib/API';
import {SafeAreaView} from 'react-native-safe-area-context';

const getWeekRange = date => {
  const startOfWeek = new Date(date);
  const dayOfWeek = startOfWeek.getDay();
  const diff = startOfWeek.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
  startOfWeek.setDate(diff);
  return Array.from({length: 7}, (_, i) => {
    const d = new Date(startOfWeek);
    d.setDate(d.getDate() + i);
    return d;
  });
};

const generateMonthGrid = date => {
  const year = date.getFullYear();
  const month = date.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);

  const startDay = firstDayOfMonth.getDay();
  const endDay = lastDayOfMonth.getDay();

  const daysBefore = startDay;
  const daysAfter = 6 - endDay;

  const gridStartDate = new Date(firstDayOfMonth);
  gridStartDate.setDate(firstDayOfMonth.getDate() - daysBefore);

  const totalDays = daysBefore + lastDayOfMonth.getDate() + daysAfter;

  return Array.from({length: totalDays}, (_, i) => {
    const d = new Date(gridStartDate);
    d.setDate(gridStartDate.getDate() + i);
    return d;
  });
};

const formatDate = date => {
  const day = date.getDate();
  return `${day < 10 ? '0' + day : day}`;
};

const isSameDay = (d1, d2) =>
  d1.getFullYear() === d2.getFullYear() &&
  d1.getMonth() === d2.getMonth() &&
  d1.getDate() === d2.getDate();

const filterDataByDate = (data, date) =>
  data.filter(item => isSameDay(new Date(item.date), date));

const FieldTask = ({navigation}) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [weekOffset, setWeekOffset] = useState(0);
  const [monthOffset, setMonthOffset] = useState(0);
  const [currentWeek, setCurrentWeek] = useState(getWeekRange(new Date()));
  const [time, setTime] = useState('week');
  const [showModal, setShowModal] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const GetTasks = async () => {
    try {
      const response = await fetch(APIS.schedules, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${global.UserToken}`,
          Accept: 'application/json',
        },
      });

      const result = await response.json();
      console.warn('✅ Tasks API Response:', result);

      if (result?.data) {
        setTasks(result.data);
      } else {
        setTasks([]);
      }
    } catch (error) {
      console.warn('❌ Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    GetTasks();
  }, []);

  useEffect(() => {
    setCurrentWeek(getWeekRange(selectedDate));
  }, [selectedDate]);

  useEffect(() => {
    const newDate = new Date();
    newDate.setDate(newDate.getDate() + weekOffset * 7 + monthOffset * 30);
    setSelectedDate(newDate);
  }, [weekOffset, monthOffset]);

  const getCurrentWeekRangeText = () => {
    if (currentWeek.length === 7) {
      const startDay = formatDate(currentWeek[0]);
      const endDay = formatDate(currentWeek[6]);
      const startMonth = currentWeek[0].toLocaleString('en-US', {
        month: 'short',
      });
      return `${startMonth} ${startDay}-${formatDate(currentWeek[6])}`;
    }
    return '';
  };

  const local_data = [
    {label: 'Week', value: 'week'},
    {label: 'Month', value: 'month'},
  ];

const getVerticalPosition = time => {
  if (!time || typeof time !== 'string') return 0;

  // API gives "HH:mm:ss" → split
  const hm = time.split(':');
  if (hm.length < 2) return 0;

  let hour = parseInt(hm[0], 10);
  const minute = parseInt(hm[1], 10);

  if (isNaN(hour) || isNaN(minute)) return 0;

  // total minutes since midnight
  const totalMinutes = hour * 60 + minute;

  // scale to container height (400 in your code)
  return (totalMinutes / 1440) * 400;
};


  const handleMonthChange = direction => {
    setMonthOffset(prevOffset => prevOffset + direction);
  };

  const getScheduleItemBubbleStyle = items => ({
    height: hp('5%'),
    minWidth: wp('10%'),
    borderRadius: 20,
    backgroundColor: '#AD94F3',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: items.length === 1 ? 'center' : 'space-between',
    paddingHorizontal: 6,
  });

  return (
    <View>
      <View style={styles.container}>
        {/* Top Controls */}
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          {time === 'week' ? (
            <View style={styles.weekNav}>
              <TouchableOpacity onPress={() => setWeekOffset(w => w - 1)}>
                <Ionicons name="chevron-back" size={15} color="white" />
              </TouchableOpacity>
              <Text style={{color: 'white'}}>{getCurrentWeekRangeText()}</Text>
              <TouchableOpacity onPress={() => setWeekOffset(w => w + 1)}>
                <Ionicons name="chevron-forward" size={15} color="white" />
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.monthNav}>
              <TouchableOpacity onPress={() => handleMonthChange(-1)}>
                <Ionicons name="chevron-back" size={15} color="white" />
              </TouchableOpacity>
              <Text style={{color: 'white'}}>
                {selectedDate.toLocaleDateString('en-US', {
                  month: 'short',
                  year: 'numeric',
                })}
              </Text>
              <TouchableOpacity onPress={() => handleMonthChange(1)}>
                <Ionicons name="chevron-forward" size={15} color="white" />
              </TouchableOpacity>
            </View>
          )}
          <Dropdown
            style={styles.dropdown}
            selectedTextStyle={styles.selectedTextStyle}
            placeholderStyle={styles.placeholderStyle}
            containerStyle={styles.containerStyle}
            itemContainerStyle={styles.itemContainerStyle}
            itemTextStyle={styles.itemTextStyle}
            renderRightIcon={() => (
              <MaterialIcons
                name="arrow-drop-down"
                size={15}
                color="white"
                style={styles.iconStyle}
              />
            )}
            iconStyle={styles.iconStyle}
            maxHeight={hp('20%')}
            showsVerticalScrollIndicator={false}
            value={time}
            data={local_data}
            valueField="value"
            labelField="label"
            placeholder="Select View"
            onChange={e => setTime(e.value)}
          />
        </View>

        {/* Weekly View */}
        {time === 'week' ? (
          <View>
            <View style={styles.daysContainer}>
              {currentWeek.map((day, index) => {
                const daySchedule = filterDataByDate(tasks, day);
                const isActiveDay = isSameDay(day, selectedDate);

                const groupedByTime = daySchedule.reduce((acc, item) => {
                  if (!acc[item.startTime]) acc[item.startTime] = [];
                  acc[item.startTime].push(item);
                  return acc;
                }, {});

                const hasSchedule = Object.keys(groupedByTime).length > 0;

                return (
                  <View key={index}>
                    <TouchableOpacity
                      style={[styles.dayButton, isActiveDay && styles.selectedDay]}
                      onPress={() => setSelectedDate(day)}>
                      <View style={styles.dayBox}>
                        <Text style={styles.dayOfWeek}>
                          {day.toLocaleDateString('en-US', {
                            weekday: 'short',
                          }).charAt(0)}
                        </Text>
                        <Text style={styles.dayOfMonth}>{formatDate(day)}</Text>
                      </View>
                    </TouchableOpacity>

                    <View style={styles.scheduleColumn}>
                      {!hasSchedule && (
                        <View style={styles.scheduleColumnBackground} />
                      )}
                      <View style={styles.verticalLineLong} />

                      {Object.entries(groupedByTime).map(([time, items], i) => {
                        const topPosition = getVerticalPosition(time);
                        return (
                          <TouchableOpacity
                            key={i}
                            style={[
                              styles.scheduleItem,
                              {
                                position: 'absolute',
                                top: topPosition - 15,
                                left: -20,
                                flexDirection: 'row',
                                alignItems: 'center',
                                zIndex: 1,
                              },
                            ]}
                            onPress={() => {
                              setSelectedDate(day);
                              setSelectedItems(items);
                              setShowModal(true);
                            }}>
                            <View style={getScheduleItemBubbleStyle(items)}>
                              {items.map((item, idx) => (
                                <Image
                                  key={idx}
                                  source={require('../../Asesst/boy.png')}
                                  style={[
                                    styles.avatar,
                                    {
                                      borderColor: 'white',
                                      borderWidth: 2,
                                      marginLeft: idx === 0 ? 0 : -8,
                                    },
                                  ]}
                                />
                              ))}
                              {items.length > 1 && (
                                <View style={{marginLeft: 5, paddingHorizontal: 5}}>
                                  <Text style={styles.scheduleActivityText}>
                                    {items[0].description}
                                  </Text>
                                  <Text style={styles.scheduleTimeText}>
                                    {items[0].startTime}
                                  </Text>
                                </View>
                              )}
                            </View>
                          </TouchableOpacity>
                        );
                      })}
                    </View>
                  </View>
                );
              })}
            </View>
          </View>
        ) : (
          <View style={{paddingTop: 10}}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                paddingHorizontal: 10,
                height: hp('5.5%'),
                backgroundColor: '#F2F2F2',
                alignItems: 'center',
                borderRadius: 15,
              }}>
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                <Text
                  key={i}
                  style={{
                    width: wp('9.5%'),
                    textAlign: 'center',
                    fontWeight: '600',
                    color: '#000000',
                    fontSize: hp('1.98%'),
                    fontFamily: 'Manrope',
                  }}>
                  {d}
                </Text>
              ))}
            </View>

            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                paddingHorizontal: 5,
                marginTop: 10,
              }}>
              {generateMonthGrid(selectedDate).map((date, index) => {
                const day = date.getDate();
                const isCurrentMonth = date.getMonth() === selectedDate.getMonth();
                const matchedData = tasks.filter(item =>
                  isSameDay(new Date(item.date), date),
                );
                const match = matchedData[0];

                return (
                  <View
                    key={index}
                    style={{
                      width: '14.28%',
                      alignItems: 'center',
                      marginVertical: 5,
                    }}>
                    <TouchableOpacity
                      onPress={() => {
                        setSelectedDate(date);
                        if (matchedData.length > 0) {
                          setSelectedItems(matchedData);
                          setShowModal(true);
                        }
                      }}
                      style={{
                        width: wp('8%'),
                        height: hp('3.7%'),
                        borderRadius: 15,
                        backgroundColor: match ? '#AD94F3' : 'transparent',
                        alignItems: 'center',
                        justifyContent: 'center',
                        opacity: isCurrentMonth ? 1 : 0.4,
                      }}>
                      <Text
                        style={{
                          color: match ? 'white' : '#333',
                          fontWeight: '600',
                          fontSize: hp('1.75%'),
                          fontFamily: 'Manrope',
                        }}>
                        {day}
                      </Text>
                    </TouchableOpacity>
                  </View>
                );
              })}
            </View>
          </View>
        )}

        {/* Modal */}
        <Modal visible={showModal} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 30,
                }}>
                <Text
                  style={{
                    color: 'black',
                    fontWeight: '500',
                    fontSize: hp('1.75%'),
                  }}>
                  {selectedDate.toLocaleDateString('en-US', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </Text>
                <View
                  style={{
                    width: wp('5%'),
                    height: hp('2.5%'),
                    backgroundColor: '#F2F2F2',
                    borderRadius: 10,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <Ionicons
                    name="close"
                    size={15}
                    color="black"
                    onPress={() => setShowModal(false)}
                  />
                </View>
              </View>
              <FlatList
                data={selectedItems}
                keyExtractor={(_, index) => index.toString()}
                renderItem={({item}) => (
                  <TouchableOpacity
                    style={[styles.modalItem, {backgroundColor: '#AD94F3'}]}>
                    <View
                      style={[
                        {
                          width: wp('10.2%'),
                          height: hp('5%'),
                          alignItems: 'center',
                          justifyContent: 'center',
                          borderRadius: 10,
                          marginRight: 10,
                        },
                        {backgroundColor: '#baaae5'},
                      ]}>
                      <Image
                        source={require('../../Asesst/boy.png')}
                        style={styles.modalAvatar}
                      />
                    </View>
                    <View>
                      <Text style={styles.modalText}>{item.resourceName}</Text>
                      <Text style={styles.modalText1}>
                        {item.description} at {item.startTime}
                      </Text>
                    </View>
                  </TouchableOpacity>
                )}
              />
            </View>
          </View>
        </Modal>
      </View>
      <View style={{marginTop: 3, alignSelf: 'flex-end'}}>
        <Plus onPress={() => navigation.navigate('CreateTask')} />
      </View>
    </View>
  );
};

export default FieldTask;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: 'white',
    marginTop: 10,
    borderRadius: 30,
    // height: 530,
    height: hp('65.5%'),
  },
  dropdown: {
    backgroundColor: '#7CAABB',
    borderRadius: 5,
    paddingHorizontal: 5,
    marginBottom: 16,
    // height: 22,
    height: hp('2.7%'),
    // width: 80,
    width: wp('20%'),
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 2,
  },
  selectedTextStyle: {
    // fontSize: 12,
    fontSize: hp('1.5%'),
    color: 'white',
    fontWeight: '500',
    fontFamily: 'Manrope',
  },
  placeholderStyle: {
    // fontSize: 12,
    fontSize: hp('1.5%'),
    color: 'white',
    fontWeight: '500',
    fontFamily: 'Manrope',
  },
  containerStyle: {
    // width: '21%',
    width: wp('20%'),
    // height: 40,
    height: hp('5%'),
    // marginLeft:50,
    // marginTop:25,
    backgroundColor: '#7CAABB',
  },
  itemTextStyle: {
    color: 'white',
    // fontSize: 12,
    fontSize: hp('1.5%'),
    fontWeight: '500',
    // height: 20,
    height: hp('2.5%'),
    backgroundColor: '#7CAABB',
    // width: 80,
   width: wp('21%'),
    position: 'absolute',
    right: 12,
    textAlign: 'center',
    fontFamily: 'Manrope',
  },
  itemContainerStyle: {
    // backgroundColor:'#7CAABB',
    // width: 150,
    width: wp('38%'),
    // height: 20,
    height: hp('2.5%'),
    alignItems: 'center',
    justifyContent: 'center',
    // borderRadius:5
  },
  weekNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderRadius: 20,
    // height: 24,
    height: hp('2.9%'),
    // width: 110,
    width: wp('28%'),
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: '#7CAABB',
  },
  monthNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderRadius: 20,
    // height: 24,
    height: hp('2.9%'),
    // width: 110,
    width: wp('28%'),
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: '#7CAABB',
  },
  daysContainer: {
    // flex:1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#F2F2F2',
    borderRadius: 20,
    paddingHorizontal: 10,
  },
  dayButton: {
    alignItems: 'center',
    position: 'absolute',
    left: -27,
    // top: 0,
    borderRadius: 5,
  },
  selectedDay: {
    // fontSize: 16,
    fontSize: hp('1.98%'),
    fontWeight: '600',
    color: '#32546E',
    fontFamily: 'Manrope',
  },
  dayOfWeek: {
    // fontSize: 16,
    fontSize: hp('1.98%'),
    color: '#0000004D',
    fontWeight: '600',
    fontFamily: 'Manrope',
  },
  dayOfMonth: {
    // fontSize: 16,
    fontSize: hp('1.98%'),
    fontWeight: '600',
    color: '#0000004D',
    fontFamily: 'Manrope',
  },
  dayBox: {
  backgroundColor: 'white',
  // width: 53,
  width: wp('13.9%'),
  // height: 60,
  height: hp('7.48%'),
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius: 10,
  marginTop:5
  // marginBottom: 10,
},
  scheduleColumn: {
      // flex: 1,
    // position: 'relative',
    // height: 400,
    height: hp('49.5%'),
    // marginTop: 65,
    marginTop: hp('8.1%'),
    // width: 1,
  // alignSelf: 'stretch',
  // backgroundColor: 'transparent',
  },
    scheduleColumnBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'transparent', // You can change this color
    zIndex: -1, // Keep it behind schedule items
  },
  verticalLineLong: {
    position: 'absolute',
    // left: 0,
    // top: 0,
    // width: 2,
    width: wp('0.5%'),
    // height: 400,
    height: hp('49.5%'),
    // backgroundColor: '#E0E0E0',
    zIndex: 0,
    backgroundColor: '#E0E0E0',
  },
  scheduleItem: {
    // minWidth: 50,
    minWidth: wp('12.7%'),
    // height: 40,
    height: hp('5%'),
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    padding: 2,
  },
  avatar: {
    // width: 25,
    width: wp('6.5%'),
    // height: 25,
    height: hp('3.2%'),
    borderRadius: 15,
  },
  monthText: {
    // fontSize: 20,
    fontSize: hp('2.2%'),
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 30,
    fontFamily: 'Manrope',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: '#00000088',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,

    // width: '90%',
    width: wp('90%'),
    borderRadius: 15,
    // maxHeight: '70%',
    maxHeight: hp('70%'),
    // minHeight: '50%',
    minHeight: hp('49.5%'),
  },
  modalTitle: {
    // fontSize: 16,
    fontSize: hp('1.98%'),
    fontWeight: '500',
    marginBottom: 10,
    fontFamily: 'Manrope',
  },
  modalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    padding: 8,
    borderRadius: 11,
  },
  modalAvatar: {
    // width: 30,
    width: wp('7%'),
    // height: 30,
    height: hp('3.7%'),
    resizeMode: 'contain',
    borderRadius: 15,
    // marginRight: 10,
  },
  modalText: {
    // fontSize: 14,
    fontSize: hp('1.75%'),
    fontWeight: '500',
    color: 'black',
    marginBottom: 5,
    fontFamily: 'Manrope',
  },
  modalText1: {
    // fontSize: 10,
    fontSize: hp('1.25%'),
    fontWeight: '400',
    color: 'black',
    fontFamily: 'Manrope',
  },
  modalCloseButton: {
    marginTop: 10,
    alignSelf: 'flex-end',
    backgroundColor: '#7CAABB',
    padding: 8,
    borderRadius: 8,
  },
  // dayColumn: {
  //   backgroundColor: 'black',
  //   // height: 60,
  //   height: hp('7.48%'),
  //   width: '100%',
  // },
  // card: {
  //   // width: 40,
  //   // height: 40,
  //   borderRadius: 10,
  //   justifyContent: 'center',
  //   alignItems: 'center',
  //   elevation: 5,
  // },
  // img: {
  //   width: 30,
  //   height: 30,
  //   resizeMode: 'contain',
  // },
});


