// 간단한 달력 컴포넌트 (웹 호환)
import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { format } from 'date-fns';
import COLORS from '../constants/colors';

const SimpleCalendar = ({ schedules = [], onDayPress }) => {
  const markedDates = useMemo(() => {
    const marks = {};
    schedules.forEach((schedule) => {
      const dateKey = format(new Date(schedule.dueDate), 'yyyy-MM-dd');
      if (!marks[dateKey]) {
        marks[dateKey] = [];
      }
      marks[dateKey].push(schedule);
    });
    return marks;
  }, [schedules]);

  const sortedDates = Object.keys(markedDates).sort();

  return (
    <ScrollView style={styles.container}>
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
          <View style={[styles.dot, { backgroundColor: COLORS.success }]} />
          <Text style={styles.legendText}>완료</Text>
        </View>
      </View>

      <View style={styles.dateList}>
        {sortedDates.map((date) => {
          const dateSchedules = markedDates[date];
          const completed = dateSchedules.filter(s => s.completed).length;
          const total = dateSchedules.length;

          return (
            <TouchableOpacity
              key={date}
              style={styles.dateCard}
              onPress={() => onDayPress({ dateString: date })}
            >
              <View style={styles.dateHeader}>
                <Text style={styles.dateText}>{format(new Date(date), 'yyyy년 MM월 dd일')}</Text>
                <Text style={styles.countText}>{completed}/{total}</Text>
              </View>
              <View style={styles.scheduleIcons}>
                {dateSchedules.map((schedule) => (
                  <Text
                    key={schedule.id}
                    style={[
                      styles.scheduleIcon,
                      { opacity: schedule.completed ? 0.4 : 1 }
                    ]}
                  >
                    {schedule.icon}
                  </Text>
                ))}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 16,
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    marginBottom: 16,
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
  dateList: {
    gap: 12,
  },
  dateCard: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 12,
  },
  dateHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  dateText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  countText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.success,
  },
  scheduleIcons: {
    flexDirection: 'row',
    gap: 8,
  },
  scheduleIcon: {
    fontSize: 24,
  },
});

export default SimpleCalendar;


