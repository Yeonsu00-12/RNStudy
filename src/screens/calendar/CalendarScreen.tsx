import Calendar from '@/components/calendar/Calendar';
import Schedule from '@/components/calendar/Schedule';
import {colors} from '@/constants/colors';
import useGetCalendar from '@/hooks/queries/useGetCalendar';
import useThemeStore, {Theme} from '@/store/theme';
import {getMonthYearDetails, getNewMonthYear} from '@/utils/date';
import {useNavigation} from '@react-navigation/native';
import React, {useEffect, useState} from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

function CalendarScreen() {
  const {theme} = useThemeStore();
  const styles = styling(theme);

  const navigation = useNavigation();
  const currnetMonthYear = getMonthYearDetails(new Date());
  const [monthYear, setMonthYear] = useState(currnetMonthYear);
  const [selectedDate, setSelecteDate] = useState(0);
  const {data: posts} = useGetCalendar(monthYear.year, monthYear.month);

  const moveToToday = () => {
    setSelecteDate(new Date().getDate());
    setMonthYear(getMonthYearDetails(new Date()));
  };

  const handleUpdatedMonth = (increment: number) => {
    setSelecteDate(0);
    setMonthYear(prev => getNewMonthYear(prev, increment));
  };

  const handlePressSchedule = (postId: number) => {
    navigation.navigate('Feed', {
      screen: 'FeedDetail',
      params: {id: postId},
      initial: false,
    });
  };

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Pressable onPress={moveToToday} style={{paddingHorizontal: 10}}>
          <Text style={{color: colors[theme].PINK_700, fontWeight: 'bold'}}>
            오늘
          </Text>
        </Pressable>
      ),
    });
  }, [navigation, moveToToday]);

  return (
    <SafeAreaView style={styles.container}>
      <Calendar
        monthYear={monthYear}
        schedules={posts ?? []}
        onChangeMonth={handleUpdatedMonth}
        onPressDate={(date: number) => setSelecteDate(date)}
        selectedDate={selectedDate}
      />
      <ScrollView
        style={styles.scheduleContainer}
        contentContainerStyle={{gap: 20}}>
        {posts?.[selectedDate]?.map(post => (
          <Schedule
            key={post.id}
            title={post.title}
            subTitle={post.address}
            onPress={() => handlePressSchedule(post.id)}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styling = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors[theme].WHITE,
    },
    scheduleContainer: {
      padding: 20,
      backgroundColor: colors[theme].WHITE,
    },
  });

export default CalendarScreen;
