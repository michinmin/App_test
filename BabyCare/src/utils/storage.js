// AsyncStorage 래퍼 함수
import AsyncStorage from '@react-native-async-storage/async-storage';

// 스토리지 키
const KEYS = {
  CHILDREN: 'babycare_children',
  SCHEDULES: 'babycare_schedules',
  NOTIFICATIONS_ENABLED: 'babycare_notifications_enabled',
  FIRST_LAUNCH: 'babycare_first_launch',
};

/**
 * 자녀 목록 저장
 * @param {Array} children - 자녀 배열
 * @returns {Promise<boolean>} - 성공 여부
 */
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

/**
 * 자녀 목록 불러오기
 * @returns {Promise<Array>} - 자녀 배열
 */
export const loadChildren = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(KEYS.CHILDREN);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error('자녀 데이터 로드 실패:', error);
    return [];
  }
};

/**
 * 일정 데이터 저장
 * @param {Object} schedules - 일정 객체 { childId: [...schedules] }
 * @returns {Promise<boolean>} - 성공 여부
 */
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

/**
 * 일정 데이터 불러오기
 * @returns {Promise<Object>} - 일정 객체
 */
export const loadSchedules = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(KEYS.SCHEDULES);
    return jsonValue != null ? JSON.parse(jsonValue) : {};
  } catch (error) {
    console.error('일정 데이터 로드 실패:', error);
    return {};
  }
};

/**
 * 알림 설정 저장
 * @param {boolean} enabled - 알림 활성화 여부
 * @returns {Promise<boolean>} - 성공 여부
 */
export const saveNotificationsSetting = async (enabled) => {
  try {
    await AsyncStorage.setItem(KEYS.NOTIFICATIONS_ENABLED, JSON.stringify(enabled));
    return true;
  } catch (error) {
    console.error('알림 설정 저장 실패:', error);
    return false;
  }
};

/**
 * 알림 설정 불러오기
 * @returns {Promise<boolean>} - 알림 활성화 여부
 */
export const loadNotificationsSetting = async () => {
  try {
    const value = await AsyncStorage.getItem(KEYS.NOTIFICATIONS_ENABLED);
    return value != null ? JSON.parse(value) : true; // 기본값: true
  } catch (error) {
    console.error('알림 설정 로드 실패:', error);
    return true;
  }
};

/**
 * 첫 실행 여부 확인
 * @returns {Promise<boolean>} - 첫 실행 여부
 */
export const isFirstLaunch = async () => {
  try {
    const value = await AsyncStorage.getItem(KEYS.FIRST_LAUNCH);
    if (value === null) {
      // 첫 실행이므로 플래그 저장
      await AsyncStorage.setItem(KEYS.FIRST_LAUNCH, 'false');
      return true;
    }
    return false;
  } catch (error) {
    console.error('첫 실행 확인 실패:', error);
    return true;
  }
};

/**
 * 모든 데이터 삭제 (초기화)
 * @returns {Promise<boolean>} - 성공 여부
 */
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

