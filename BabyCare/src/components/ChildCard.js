// 자녀 정보 카드 컴포넌트
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { formatToKorean, getCurrentAgeInMonths } from '../utils/dateCalculator';
import COLORS from '../constants/colors';

const ChildCard = ({ child, onPress, onDelete, upcomingCount = 0 }) => {
  const ageInMonths = getCurrentAgeInMonths(child.birthDate);
  const years = Math.floor(ageInMonths / 12);
  const months = ageInMonths % 12;

  const handleDelete = () => {
    Alert.alert(
      '자녀 삭제',
      `${child.name}의 정보를 삭제하시겠습니까?\n모든 일정 데이터가 함께 삭제됩니다.`,
      [
        { text: '취소', style: 'cancel' },
        {
          text: '삭제',
          style: 'destructive',
          onPress: () => onDelete(child.id),
        },
      ]
    );
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>👶</Text>
        </View>
        <View style={styles.infoContainer}>
          <Text style={styles.name}>{child.name}</Text>
          <Text style={styles.birthDate}>{formatToKorean(child.birthDate)}</Text>
          <Text style={styles.age}>
            {years > 0 ? `만 ${years}세 ${months}개월` : `${months}개월`}
          </Text>
        </View>
        <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
          <Text style={styles.deleteIcon}>🗑️</Text>
        </TouchableOpacity>
      </View>

      {upcomingCount > 0 && (
        <View style={styles.footer}>
          <Text style={styles.upcomingText}>
            📅 다가오는 일정: <Text style={styles.upcomingCount}>{upcomingCount}건</Text>
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.pastelBeige,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 32,
  },
  infoContainer: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  birthDate: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  age: {
    fontSize: 14,
    color: COLORS.textLight,
  },
  deleteButton: {
    padding: 8,
  },
  deleteIcon: {
    fontSize: 20,
  },
  footer: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  upcomingText: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  upcomingCount: {
    fontWeight: '700',
    color: COLORS.primary,
  },
});

export default ChildCard;

