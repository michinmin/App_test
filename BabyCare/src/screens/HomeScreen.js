// 홈 화면
import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import { useApp } from '../context/AppContext';
import ChildCard from '../components/ChildCard';
import ScheduleItem from '../components/ScheduleItem';
import { isThisWeek, getDaysUntil } from '../utils/dateCalculator';
import COLORS from '../constants/colors';

const HomeScreen = ({ navigation }) => {
  const {
    childrenList,
    schedules,
    removeChild,
    toggleScheduleCompletion,
    loading,
  } = useApp();

  // 이번 주 예정 일정 (완료되지 않은 것만)
  const upcomingSchedules = useMemo(() => {
    const allSchedules = Object.values(schedules).flat();
    return allSchedules
      .filter((schedule) => !schedule.completed && isThisWeek(schedule.dueDate))
      .sort((a, b) => getDaysUntil(a.dueDate) - getDaysUntil(b.dueDate));
  }, [schedules]);

  // 자녀별 다가오는 일정 수 계산
  const getUpcomingCount = (childId) => {
    const childSchedules = schedules[childId] || [];
    return childSchedules.filter(
      (schedule) => !schedule.completed && isThisWeek(schedule.dueDate)
    ).length;
  };

  // 자녀 삭제 핸들러
  const handleDeleteChild = async (childId) => {
    try {
      await removeChild(childId);
      Alert.alert('삭제 완료', '자녀 정보가 삭제되었습니다.');
    } catch (error) {
      Alert.alert('오류', '삭제 중 오류가 발생했습니다.');
    }
  };

  // 일정 완료 토글
  const handleToggleSchedule = async (childId, scheduleId) => {
    try {
      await toggleScheduleCompletion(childId, scheduleId);
    } catch (error) {
      Alert.alert('오류', '일정 변경 중 오류가 발생했습니다.');
    }
  };

  // 자녀 카드 클릭 시 해당 자녀의 전체 일정 보기
  const handleChildPress = (child) => {
    navigation.navigate('ChildSchedules', { child });
  };

  // 새 자녀 추가
  const handleAddChild = () => {
    if (childrenList.length >= 2) {
      Alert.alert('등록 제한', '최대 2명까지만 등록 가능합니다.');
      return;
    }
    navigation.navigate('Onboarding');
  };

  // 새로고침
  const [refreshing, setRefreshing] = React.useState(false);
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* 헤더 */}
        <View style={styles.header}>
          <Text style={styles.title}>👶 BabyCare</Text>
          <Text style={styles.subtitle}>우리 아이 건강 관리</Text>
        </View>

        {/* 자녀 목록 */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>등록된 자녀</Text>
            {childrenList.length < 2 && (
              <TouchableOpacity onPress={handleAddChild}>
                <Text style={styles.addButton}>+ 추가</Text>
              </TouchableOpacity>
            )}
          </View>

          {childrenList.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>👶</Text>
              <Text style={styles.emptyText}>등록된 자녀가 없습니다</Text>
              <TouchableOpacity style={styles.emptyButton} onPress={handleAddChild}>
                <Text style={styles.emptyButtonText}>자녀 등록하기</Text>
              </TouchableOpacity>
            </View>
          ) : (
            childrenList.map((child) => (
              <ChildCard
                key={child.id}
                child={child}
                onPress={() => handleChildPress(child)}
                onDelete={handleDeleteChild}
                upcomingCount={getUpcomingCount(child.id)}
              />
            ))
          )}
        </View>

        {/* 이번 주 예정 */}
        {upcomingSchedules.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📅 이번 주 예정</Text>
            {upcomingSchedules.map((schedule) => {
              const child = childrenList.find((c) => c.id === schedule.childId);
              return (
                <View key={schedule.id}>
                  <Text style={styles.childName}>{child?.name}</Text>
                  <ScheduleItem
                    schedule={schedule}
                    onToggleComplete={() =>
                      handleToggleSchedule(schedule.childId, schedule.id)
                    }
                  />
                </View>
              );
            })}
          </View>
        )}

        {/* 안내 문구 */}
        {childrenList.length > 0 && upcomingSchedules.length === 0 && (
          <View style={styles.infoBox}>
            <Text style={styles.infoText}>
              ✅ 이번 주 예정된 일정이 없습니다
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

// 자녀별 전체 일정 화면 (간단한 버전)
export const ChildSchedulesScreen = ({ route, navigation }) => {
  const { child } = route.params;
  const { schedules, toggleScheduleCompletion } = useApp();

  const childSchedules = schedules[child.id] || [];
  const sortedSchedules = [...childSchedules].sort(
    (a, b) => getDaysUntil(a.dueDate) - getDaysUntil(b.dueDate)
  );

  React.useLayoutEffect(() => {
    navigation.setOptions({
      title: `${child.name}의 일정`,
    });
  }, [navigation, child]);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {sortedSchedules.map((schedule) => (
          <ScheduleItem
            key={schedule.id}
            schedule={schedule}
            onToggleComplete={() => toggleScheduleCompletion(child.id, schedule.id)}
          />
        ))}
      </ScrollView>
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
    paddingBottom: 40,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  addButton: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.primary,
  },
  emptyState: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 16,
    padding: 40,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.border,
    borderStyle: 'dashed',
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    marginBottom: 20,
  },
  emptyButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  emptyButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  childName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginBottom: 8,
    marginLeft: 4,
  },
  infoBox: {
    backgroundColor: COLORS.pastelBeige + '40',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  infoText: {
    fontSize: 15,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});

export default HomeScreen;

