// 전역 상태 관리 Context (웹/모바일 호환)
import React, { createContext, useState, useEffect, useContext } from 'react';
import { Platform } from 'react-native';
import uuid from 'react-native-uuid';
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

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [childrenList, setChildrenList] = useState([]);
  const [schedules, setSchedules] = useState({});
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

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

      const childSchedules = generateSchedulesForChild(newChild.id, birthDate);
      const updatedSchedules = { ...schedules, [newChild.id]: childSchedules };
      setSchedules(updatedSchedules);
      await saveSchedules(updatedSchedules);

      // 웹에서는 알림 스킵
      if (Platform.OS !== 'web' && notificationsEnabled) {
        await scheduleNotifications(childSchedules);
      }

      return newChild;
    } catch (error) {
      console.error('자녀 추가 오류:', error);
      throw error;
    }
  };

  const removeChild = async (childId) => {
    try {
      const updatedChildren = childrenList.filter((child) => child.id !== childId);
      setChildrenList(updatedChildren);
      await saveChildren(updatedChildren);

      const updatedSchedules = { ...schedules };
      delete updatedSchedules[childId];
      setSchedules(updatedSchedules);
      await saveSchedules(updatedSchedules);
    } catch (error) {
      console.error('자녀 삭제 오류:', error);
      throw error;
    }
  };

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

  const toggleNotifications = async (enabled) => {
    try {
      setNotificationsEnabled(enabled);
      await saveNotificationsSetting(enabled);
      
      if (Platform.OS === 'web') {
        console.log('웹에서는 알림이 지원되지 않습니다');
        return;
      }

      if (enabled) {
        const allSchedules = Object.values(schedules).flat();
        await scheduleNotifications(allSchedules);
      } else {
        const Notifications = await import('expo-notifications');
        await Notifications.cancelAllScheduledNotificationsAsync();
      }
    } catch (error) {
      console.error('알림 설정 토글 오류:', error);
    }
  };

  const generateSchedulesForChild = (childId, birthDate) => {
    const allSchedules = [];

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

  const scheduleNotifications = async (scheduleList) => {
    if (Platform.OS === 'web') return;
    
    try {
      const Notifications = await import('expo-notifications');
      const upcomingSchedules = scheduleList.filter(
        (schedule) => !schedule.completed && new Date(schedule.dueDate) > new Date()
      );

      for (const schedule of upcomingSchedules) {
        const dueDate = new Date(schedule.dueDate);

        const oneDayBefore = new Date(dueDate);
        oneDayBefore.setDate(oneDayBefore.getDate() - 1);
        oneDayBefore.setHours(9, 0, 0, 0);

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

        const sameDay = new Date(dueDate);
        sameDay.setHours(9, 0, 0, 0);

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

  const value = {
    childrenList,
    schedules,
    notificationsEnabled,
    loading,
    addChild,
    removeChild,
    toggleScheduleCompletion,
    toggleNotifications,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export default AppContext;


