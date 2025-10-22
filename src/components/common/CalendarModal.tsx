import {Modal, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import DatePicker from 'react-native-date-picker';
import {colors} from '@/constants/colors';
import useThemeStore, {Theme} from '@/store/theme';

interface DatePickerProps {
  openDate: boolean;
  setOpenDate: React.Dispatch<React.SetStateAction<boolean>>;
  postForm: {
    values: {
      title: string;
      description: string;
      date: Date;
      color: string;
      score: number;
    };
    touched: Record<string, boolean>;
    errors: Record<string, string>;
    onChange: (
      name: 'color' | 'title' | 'date' | 'score' | 'description',
      value: string | number | Date,
    ) => void;
  };
}

export default function CalendarModal({
  openDate,
  setOpenDate,
  postForm,
}: DatePickerProps) {
  const {theme} = useThemeStore();
  const styles = styling(theme);
  return (
    <Modal
      visible={openDate}
      transparent
      animationType="slide"
      onRequestClose={() => setOpenDate(false)}>
      <View style={styles.modalOverlay}>
        {/* 배경 터치 시 닫기 */}
        <TouchableOpacity
          style={styles.backdrop}
          activeOpacity={1}
          onPress={() => setOpenDate(false)}
        />

        {/* 하단 컨텐츠 */}
        <View style={styles.modalContent}>
          {/* 버튼 헤더 */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity onPress={() => setOpenDate(false)}>
              <Text style={styles.cancelButton}>취소</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                postForm.onChange('date', postForm.values.date);
                setOpenDate(false);
              }}>
              <Text style={styles.confirmButton}>완료</Text>
            </TouchableOpacity>
          </View>

          {/* DatePicker - modal prop 제거! */}
          <View style={styles.datePickerContainer}>
            <DatePicker
              locale="ko"
              mode="date"
              date={postForm.values.date}
              onDateChange={(date: Date) => postForm.onChange('date', date)}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styling = (theme: Theme) =>
  StyleSheet.create({
    modalOverlay: {
      flex: 1,
      justifyContent: 'flex-end', // 하단 정렬
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    backdrop: {
      flex: 1,
    },
    modalContent: {
      width: '100%',
      backgroundColor: 'white',
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      paddingBottom: 40,
    },
    buttonContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      paddingVertical: 16,
      borderBottomWidth: 1,
      borderBottomColor: colors[theme].GRAY_200,
    },
    cancelButton: {
      fontSize: 17,
      color: colors[theme].GRAY_500,
    },
    confirmButton: {
      fontSize: 17,
      color: '#007AFF',
      fontWeight: '600',
    },
    datePickerContainer: {
      alignSelf: 'center', // 중앙 정렬
      width: '100%', // 전체 너비
      alignItems: 'center', // DatePicker 중앙 정렬
      paddingVertical: 10,
    },
  });
