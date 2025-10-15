// AsyncStorage 래퍼 (웹 호환)
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  CHILDREN: 'babycare_children',
  SCHEDULES: 'babycare_schedules',
  NOTIFICATIONS_ENABLED: 'babycare_notifications_enabled',
  FIRST_LAUNCH: 'babycare_first_launch',
};

export const saveChildren = async (children) => {
  try {
    const jsonValue = JSON.stringify(children);
    await AsyncStorage.setItem(KEYS.CHILDREN, jsonValue);
    return true;
  } catch (error) {
    console.error('자녀 데이터 저장 실패:', error);
    return false;
  }
};

export const loadChildren = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(KEYS.CHILDREN);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error('자녀 데이터 로드 실패:', error);
    return [];
  }
};

export const saveSchedules = async (schedules) => {
  try {
    const jsonValue = JSON.stringify(schedules);
    await AsyncStorage.setItem(KEYS.SCHEDULES, jsonValue);
    return true;
  } catch (error) {
    console.error('일정 데이터 저장 실패:', error);
    return false;
  }
};

export const loadSchedules = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(KEYS.SCHEDULES);
    return jsonValue != null ? JSON.parse(jsonValue) : {};
  } catch (error) {
    console.error('일정 데이터 로드 실패:', error);
    return {};
  }
};

export const saveNotificationsSetting = async (enabled) => {
  try {
    await AsyncStorage.setItem(KEYS.NOTIFICATIONS_ENABLED, JSON.stringify(enabled));
    return true;
  } catch (error) {
    console.error('알림 설정 저장 실패:', error);
    return false;
  }
};

export const loadNotificationsSetting = async () => {
  try {
    const value = await AsyncStorage.getItem(KEYS.NOTIFICATIONS_ENABLED);
    return value != null ? JSON.parse(value) : true;
  } catch (error) {
    return true;
  }
};

export const isFirstLaunch = async () => {
  try {
    const value = await AsyncStorage.getItem(KEYS.FIRST_LAUNCH);
    if (value === null) {
      await AsyncStorage.setItem(KEYS.FIRST_LAUNCH, 'false');
      return true;
    }
    return false;
  } catch (error) {
    return true;
  }
};

export const clearAllData = async () => {
  try {
    await AsyncStorage.multiRemove([
      KEYS.CHILDREN,
      KEYS.SCHEDULES,
      KEYS.NOTIFICATIONS_ENABLED,
    ]);
    return true;
  } catch (error) {
    console.error('데이터 초기화 실패:', error);
    return false;
  }
};

export default {
  saveChildren,
  loadChildren,
  saveSchedules,
  loadSchedules,
  saveNotificationsSetting,
  loadNotificationsSetting,
  isFirstLaunch,
  clearAllData,
};


