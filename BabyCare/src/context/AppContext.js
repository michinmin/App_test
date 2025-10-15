// 전역 상태 관리 Context
import React, { createContext, useState, useEffect, useContext } from 'react';
import uuid from 'react-native-uuid';
import * as Notifications from 'expo-notifications';
import { VACCINES, CHECKUPS } from '../data/scheduleData';
import { calculateDueDate } from '../utils/dateCalculator';
import {
  loadChildren,
  saveChildren,
  loadSchedules,
  saveSchedules,
  loadNotificationsSetting,
  saveNotificationsSetting,
} from '../utils/storage';

// Context 생성
const AppContext = createContext();

// Context Provider 컴포넌트
export const AppProvider = ({ children }) => {
  const [childrenList, setChildrenList] = useState([]);
  const [schedules, setSchedules] = useState({});
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [loading, setLoading] = useState(true);

  // 앱 시작 시 데이터 로드
  useEffect(() => {
    loadData();
  }, []);

  // 데이터 로드 함수
  const loadData = async () => {
    try {
      setLoading(true);
      const [loadedChildren, loadedSchedules, notifSetting] = await Promise.all([
        loadChildren(),
        loadSchedules(),
        loadNotificationsSetting(),
      ]);

      setChildrenList(loadedChildren);
      setSchedules(loadedSchedules);
      setNotificationsEnabled(notifSetting);
    } catch (error) {
      console.error('데이터 로드 오류:', error);
    } finally {
      setLoading(false);
    }
  };

  /**
   * 자녀 추가
   * @param {string} name - 자녀 이름
   * @param {string} birthDate - 생년월일 (YYYY-MM-DD)
   */
  const addChild = async (name, birthDate) => {
    try {
      const newChild = {
        id: uuid.v4(),
        name,
        birthDate,
        createdAt: new Date().toISOString(),
      };

      const updatedChildren = [...childrenList, newChild];
      setChildrenList(updatedChildren);
      await saveChildren(updatedChildren);

      // 해당 자녀의 일정 생성
      const childSchedules = generateSchedulesForChild(newChild.id, birthDate);
      const updatedSchedules = { ...schedules, [newChild.id]: childSchedules };
      setSchedules(updatedSchedules);
      await saveSchedules(updatedSchedules);

      // 알림 등록
      if (notificationsEnabled) {
        await scheduleNotifications(childSchedules);
      }

      return newChild;
    } catch (error) {
      console.error('자녀 추가 오류:', error);
      throw error;
    }
  };

  /**
   * 자녀 삭제
   * @param {string} childId - 자녀 ID
   */
  const removeChild = async (childId) => {
    try {
      const updatedChildren = childrenList.filter((child) => child.id !== childId);
      setChildrenList(updatedChildren);
      await saveChildren(updatedChildren);

      // 해당 자녀의 일정 삭제
      const updatedSchedules = { ...schedules };
      delete updatedSchedules[childId];
      setSchedules(updatedSchedules);
      await saveSchedules(updatedSchedules);

      // 알림 취소 (해당 자녀 관련)
      await cancelNotificationsForChild(childId);
    } catch (error) {
      console.error('자녀 삭제 오류:', error);
      throw error;
    }
  };

  /**
   * 자녀 정보 수정
   * @param {string} childId - 자녀 ID
   * @param {Object} updates - 수정할 정보 { name?, birthDate? }
   */
  const updateChild = async (childId, updates) => {
    try {
      const updatedChildren = childrenList.map((child) =>
        child.id === childId ? { ...child, ...updates } : child
      );
      setChildrenList(updatedChildren);
      await saveChildren(updatedChildren);

      // 생년월일이 변경되면 일정 재계산
      if (updates.birthDate) {
        const childSchedules = generateSchedulesForChild(childId, updates.birthDate);
        const updatedSchedules = { ...schedules, [childId]: childSchedules };
        setSchedules(updatedSchedules);
        await saveSchedules(updatedSchedules);

        // 알림 재등록
        if (notificationsEnabled) {
          await cancelNotificationsForChild(childId);
          await scheduleNotifications(childSchedules);
        }
      }
    } catch (error) {
      console.error('자녀 정보 수정 오류:', error);
      throw error;
    }
  };

  /**
   * 일정 완료 상태 토글
   * @param {string} childId - 자녀 ID
   * @param {string} scheduleId - 일정 ID
   */
  const toggleScheduleCompletion = async (childId, scheduleId) => {
    try {
      const childSchedules = schedules[childId] || [];
      const updatedChildSchedules = childSchedules.map((schedule) =>
        schedule.id === scheduleId
          ? {
              ...schedule,
              completed: !schedule.completed,
              completedDate: !schedule.completed ? new Date().toISOString() : null,
            }
          : schedule
      );

      const updatedSchedules = { ...schedules, [childId]: updatedChildSchedules };
      setSchedules(updatedSchedules);
      await saveSchedules(updatedSchedules);
    } catch (error) {
      console.error('일정 완료 토글 오류:', error);
      throw error;
    }
  };

  /**
   * 알림 설정 토글
   * @param {boolean} enabled - 활성화 여부
   */
  const toggleNotifications = async (enabled) => {
    try {
      setNotificationsEnabled(enabled);
      await saveNotificationsSetting(enabled);

      if (enabled) {
        // 모든 일정에 대해 알림 등록
        const allSchedules = Object.values(schedules).flat();
        await scheduleNotifications(allSchedules);
      } else {
        // 모든 알림 취소
        await Notifications.cancelAllScheduledNotificationsAsync();
      }
    } catch (error) {
      console.error('알림 설정 토글 오류:', error);
      throw error;
    }
  };

  /**
   * 자녀별 일정 생성
   * @param {string} childId - 자녀 ID
   * @param {string} birthDate - 생년월일
   * @returns {Array} - 일정 배열
   */
  const generateSchedulesForChild = (childId, birthDate) => {
    const allSchedules = [];

    // 예방접종 일정
    VACCINES.forEach((vaccine) => {
      const dueDate = calculateDueDate(birthDate, vaccine.age_month);
      allSchedules.push({
        id: `${childId}_${vaccine.id}`,
        childId,
        type: 'vaccine',
        ...vaccine,
        dueDate,
        completed: false,
        completedDate: null,
      });
    });

    // 건강검진 일정
    CHECKUPS.forEach((checkup) => {
      const dueDate = calculateDueDate(birthDate, checkup.age_month);
      allSchedules.push({
        id: `${childId}_${checkup.id}`,
        childId,
        type: 'checkup',
        ...checkup,
        dueDate,
        completed: false,
        completedDate: null,
      });
    });

    return allSchedules;
  };

  /**
   * 알림 예약
   * @param {Array} scheduleList - 일정 배열
   */
  const scheduleNotifications = async (scheduleList) => {
    try {
      // 완료되지 않은 미래 일정만 알림 등록
      const upcomingSchedules = scheduleList.filter(
        (schedule) => !schedule.completed && new Date(schedule.dueDate) > new Date()
      );

      for (const schedule of upcomingSchedules) {
        const dueDate = new Date(schedule.dueDate);

        // 하루 전 알림
        const oneDayBefore = new Date(dueDate);
        oneDayBefore.setDate(oneDayBefore.getDate() - 1);
        oneDayBefore.setHours(9, 0, 0, 0); // 오전 9시

        if (oneDayBefore > new Date()) {
          await Notifications.scheduleNotificationAsync({
            content: {
              title: '내일 일정이 있습니다 📅',
              body: `${schedule.name} 일정이 내일입니다.`,
              data: { scheduleId: schedule.id },
            },
            trigger: { date: oneDayBefore },
          });
        }

        // 당일 알림
        const sameDay = new Date(dueDate);
        sameDay.setHours(9, 0, 0, 0); // 오전 9시

        if (sameDay > new Date()) {
          await Notifications.scheduleNotificationAsync({
            content: {
              title: '오늘 일정이 있습니다 🎯',
              body: `${schedule.name} 일정이 오늘입니다.`,
              data: { scheduleId: schedule.id },
            },
            trigger: { date: sameDay },
          });
        }
      }
    } catch (error) {
      console.error('알림 예약 오류:', error);
    }
  };

  /**
   * 특정 자녀의 알림 취소
   * @param {string} childId - 자녀 ID
   */
  const cancelNotificationsForChild = async (childId) => {
    try {
      const allNotifications = await Notifications.getAllScheduledNotificationsAsync();
      const childScheduleIds = schedules[childId]?.map((s) => s.id) || [];

      for (const notification of allNotifications) {
        if (childScheduleIds.includes(notification.content.data?.scheduleId)) {
          await Notifications.cancelScheduledNotificationAsync(notification.identifier);
        }
      }
    } catch (error) {
      console.error('알림 취소 오류:', error);
    }
  };

  // Context 값
  const value = {
    childrenList,
    schedules,
    notificationsEnabled,
    loading,
    addChild,
    removeChild,
    updateChild,
    toggleScheduleCompletion,
    toggleNotifications,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

// Context 사용 훅
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export default AppContext;

