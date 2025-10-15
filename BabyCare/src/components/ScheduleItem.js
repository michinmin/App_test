// 일정 항목 컴포넌트
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { formatToKorean, getDaysUntil, getDateStatus } from '../utils/dateCalculator';
import COLORS from '../constants/colors';

const ScheduleItem = ({ schedule, onToggleComplete }) => {
  const daysUntil = getDaysUntil(schedule.dueDate);
  const dateStatus = getDateStatus(schedule.dueDate);

  // 상태에 따른 스타일
  const getStatusStyle = () => {
    if (schedule.completed) {
      return {
        backgroundColor: COLORS.success + '15',
        borderColor: COLORS.success,
      };
    }
    if (dateStatus === 'past') {
      return {
        backgroundColor: COLORS.danger + '15',
        borderColor: COLORS.danger,
      };
    }
    if (daysUntil <= 7 && daysUntil >= 0) {
      return {
        backgroundColor: COLORS.warning + '15',
        borderColor: COLORS.warning,
      };
    }
    return {
      backgroundColor: COLORS.cardBackground,
      borderColor: COLORS.border,
    };
  };

  // 상태 텍스트
  const getStatusText = () => {
    if (schedule.completed) {
      return { text: '완료', color: COLORS.success };
    }
    if (dateStatus === 'today') {
      return { text: '오늘', color: COLORS.warning };
    }
    if (dateStatus === 'past') {
      return { text: `${Math.abs(daysUntil)}일 전`, color: COLORS.danger };
    }
    if (daysUntil <= 7) {
      return { text: `${daysUntil}일 후`, color: COLORS.warning };
    }
    return { text: `${daysUntil}일 후`, color: COLORS.textLight };
  };

  const statusStyle = getStatusStyle();
  const statusText = getStatusText();

  return (
    <TouchableOpacity
      style={[styles.container, statusStyle]}
      onPress={() => onToggleComplete(schedule.id)}
      activeOpacity={0.7}
    >
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>{schedule.icon}</Text>
        {schedule.completed && <Text style={styles.checkMark}>✓</Text>}
      </View>

      <View style={styles.contentContainer}>
        <View style={styles.header}>
          <Text style={[styles.name, schedule.completed && styles.completedText]}>
            {schedule.name}
          </Text>
          <View style={[styles.badge, { backgroundColor: statusText.color + '20' }]}>
            <Text style={[styles.badgeText, { color: statusText.color }]}>
              {statusText.text}
            </Text>
          </View>
        </View>

        <Text style={styles.description}>{schedule.description}</Text>
        <Text style={styles.date}>{formatToKorean(schedule.dueDate)}</Text>

        {schedule.period && (
          <Text style={styles.period}>권장: {schedule.period}</Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 2,
  },
  iconContainer: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  icon: {
    fontSize: 32,
  },
  checkMark: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    fontSize: 18,
    backgroundColor: COLORS.success,
    color: 'white',
    width: 20,
    height: 20,
    borderRadius: 10,
    textAlign: 'center',
    lineHeight: 20,
    overflow: 'hidden',
  },
  contentContainer: {
    flex: 1,
    marginLeft: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    flex: 1,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: COLORS.textLight,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  description: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  date: {
    fontSize: 14,
    color: COLORS.textPrimary,
    fontWeight: '600',
    marginBottom: 4,
  },
  period: {
    fontSize: 12,
    color: COLORS.textLight,
    fontStyle: 'italic',
  },
});

export default ScheduleItem;

