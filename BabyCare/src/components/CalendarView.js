// 달력 뷰 컴포넌트
import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { format } from 'date-fns';
import COLORS from '../constants/colors';

const CalendarView = ({ schedules = [], onDayPress }) => {
  // 달력에 표시할 마킹 데이터 생성
  const markedDates = useMemo(() => {
    const marks = {};

    schedules.forEach((schedule) => {
      const dateKey = format(new Date(schedule.dueDate), 'yyyy-MM-dd');
      
      if (!marks[dateKey]) {
        marks[dateKey] = {
          marked: true,
          dots: [],
        };
      }

      // 완료된 일정은 회색, 미완료는 타입별 색상
      const dotColor = schedule.completed
        ? COLORS.textLight
        : schedule.type === 'vaccine'
        ? COLORS.vaccine
        : COLORS.checkup;

      marks[dateKey].dots.push({
        key: schedule.id,
        color: dotColor,
      });
    });

    return marks;
  }, [schedules]);

  // 오늘 날짜 스타일
  const today = format(new Date(), 'yyyy-MM-dd');
  if (markedDates[today]) {
    markedDates[today].selected = true;
    markedDates[today].selectedColor = COLORS.pastelBeige;
  } else {
    markedDates[today] = {
      selected: true,
      selectedColor: COLORS.pastelBeige,
    };
  }

  return (
    <View style={styles.container}>
      <Calendar
        current={today}
        markedDates={markedDates}
        markingType={'multi-dot'}
        onDayPress={onDayPress}
        theme={{
          backgroundColor: COLORS.background,
          calendarBackground: COLORS.cardBackground,
          textSectionTitleColor: COLORS.textSecondary,
          selectedDayBackgroundColor: COLORS.primary,
          selectedDayTextColor: '#ffffff',
          todayTextColor: COLORS.primary,
          dayTextColor: COLORS.textPrimary,
          textDisabledColor: COLORS.textLight,
          dotColor: COLORS.primary,
          selectedDotColor: '#ffffff',
          arrowColor: COLORS.primary,
          monthTextColor: COLORS.textPrimary,
          indicatorColor: COLORS.primary,
          textDayFontWeight: '400',
          textMonthFontWeight: '700',
          textDayHeaderFontWeight: '600',
          textDayFontSize: 14,
          textMonthFontSize: 18,
          textDayHeaderFontSize: 12,
        }}
        style={styles.calendar}
      />

      {/* 범례 */}
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.dot, { backgroundColor: COLORS.vaccine }]} />
          <Text style={styles.legendText}>예방접종</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.dot, { backgroundColor: COLORS.checkup }]} />
          <Text style={styles.legendText}>건강검진</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.dot, { backgroundColor: COLORS.textLight }]} />
          <Text style={styles.legendText}>완료</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  calendar: {
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
    padding: 16,
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 6,
  },
  legendText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
});

export default CalendarView;

