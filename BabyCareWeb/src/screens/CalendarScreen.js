// 달력 화면
import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Modal,
  TouchableOpacity,
} from 'react-native';
import { format } from 'date-fns';
import { useApp } from '../context/AppContext';
import SimpleCalendar from '../components/SimpleCalendar';
import ScheduleItem from '../components/ScheduleItem';
import COLORS from '../constants/colors';

const CalendarScreen = () => {
  const { childrenList, schedules, toggleScheduleCompletion } = useApp();
  const [selectedDate, setSelectedDate] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const allSchedules = useMemo(() => {
    return Object.values(schedules).flat();
  }, [schedules]);

  const schedulesForDate = useMemo(() => {
    if (!selectedDate) return [];
    
    return allSchedules.filter(
      (schedule) =>
        format(new Date(schedule.dueDate), 'yyyy-MM-dd') === selectedDate
    );
  }, [selectedDate, allSchedules]);

  const handleDayPress = (day) => {
    setSelectedDate(day.dateString);
    setModalVisible(true);
  };

  const handleToggleSchedule = async (schedule) => {
    try {
      await toggleScheduleCompletion(schedule.childId, schedule.id);
    } catch (error) {
      console.error('일정 토글 오류:', error);
    }
  };

  const getChildName = (childId) => {
    const child = childrenList.find((c) => c.id === childId);
    return child?.name || '알 수 없음';
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>📅 달력</Text>
          <Text style={styles.subtitle}>날짜를 선택하여 일정을 확인하세요</Text>
        </View>

        <SimpleCalendar schedules={allSchedules} onDayPress={handleDayPress} />

        <View style={styles.stats}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {allSchedules.filter((s) => s.completed).length}
            </Text>
            <Text style={styles.statLabel}>완료</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {allSchedules.filter((s) => !s.completed).length}
            </Text>
            <Text style={styles.statLabel}>예정</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{allSchedules.length}</Text>
            <Text style={styles.statLabel}>전체</Text>
          </View>
        </View>
      </ScrollView>

      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {selectedDate
                  ? format(new Date(selectedDate), 'yyyy년 MM월 dd일')
                  : ''}
              </Text>
              <TouchableOpacity
                style={styles.modalCloseButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.modalCloseText}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalScroll}>
              {schedulesForDate.length === 0 ? (
                <View style={styles.emptyState}>
                  <Text style={styles.emptyIcon}>📭</Text>
                  <Text style={styles.emptyText}>
                    이 날짜에 예정된 일정이 없습니다
                  </Text>
                </View>
              ) : (
                schedulesForDate.map((schedule) => (
                  <View key={schedule.id}>
                    <Text style={styles.childTag}>
                      {getChildName(schedule.childId)}
                    </Text>
                    <ScheduleItem
                      schedule={schedule}
                      onToggleComplete={() => handleToggleSchedule(schedule)}
                    />
                  </View>
                ))
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  stats: {
    flexDirection: 'row',
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: 20,
    marginTop: 20,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  statDivider: {
    width: 1,
    backgroundColor: COLORS.border,
    marginHorizontal: 12,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '80%',
    paddingTop: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  modalCloseButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCloseText: {
    fontSize: 20,
    color: COLORS.textSecondary,
  },
  modalScroll: {
    padding: 20,
  },
  childTag: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginBottom: 8,
    marginLeft: 4,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 15,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});

export default CalendarScreen;


