// 날짜 계산 유틸리티
import { addMonths, format, differenceInDays, isBefore, isAfter, startOfDay } from 'date-fns';

/**
 * 생년월일과 개월 수를 받아 예정일을 계산
 * @param {string} birthDate - 생년월일 (YYYY-MM-DD)
 * @param {number} ageMonth - 생후 개월 수
 * @returns {string} - 예정일 (YYYY-MM-DD)
 */
export const calculateDueDate = (birthDate, ageMonth) => {
  try {
    const birth = new Date(birthDate);
    const dueDate = addMonths(birth, ageMonth);
    return format(dueDate, 'yyyy-MM-dd');
  } catch (error) {
    console.error('날짜 계산 오류:', error);
    return null;
  }
};

/**
 * 오늘부터 예정일까지 남은 일수 계산
 * @param {string} dueDate - 예정일 (YYYY-MM-DD)
 * @returns {number} - 남은 일수 (음수면 지난 일정)
 */
export const getDaysUntil = (dueDate) => {
  try {
    const today = startOfDay(new Date());
    const due = startOfDay(new Date(dueDate));
    return differenceInDays(due, today);
  } catch (error) {
    console.error('남은 일수 계산 오류:', error);
    return 0;
  }
};

/**
 * 날짜 상태 확인 (과거/오늘/미래)
 * @param {string} date - 날짜 (YYYY-MM-DD)
 * @returns {string} - 'past' | 'today' | 'future'
 */
export const getDateStatus = (date) => {
  const today = startOfDay(new Date());
  const targetDate = startOfDay(new Date(date));
  
  if (isBefore(targetDate, today)) return 'past';
  if (isAfter(targetDate, today)) return 'future';
  return 'today';
};

/**
 * 날짜를 한글 형식으로 포맷팅
 * @param {string} date - 날짜 (YYYY-MM-DD)
 * @returns {string} - 'YYYY년 MM월 DD일'
 */
export const formatToKorean = (date) => {
  try {
    const d = new Date(date);
    return format(d, 'yyyy년 MM월 dd일');
  } catch (error) {
    return date;
  }
};

/**
 * 이번 주 날짜인지 확인
 * @param {string} date - 날짜 (YYYY-MM-DD)
 * @returns {boolean} - 이번 주 여부
 */
export const isThisWeek = (date) => {
  try {
    const today = new Date();
    const targetDate = new Date(date);
    const daysDiff = differenceInDays(targetDate, today);
    
    // 오늘부터 7일 이내
    return daysDiff >= 0 && daysDiff <= 7;
  } catch (error) {
    return false;
  }
};

/**
 * 생년월일 유효성 검사
 * @param {string} birthDate - 생년월일 (YYYY-MM-DD)
 * @returns {boolean} - 유효 여부
 */
export const isValidBirthDate = (birthDate) => {
  try {
    const birth = new Date(birthDate);
    const today = new Date();
    
    // 미래 날짜 불가
    if (isAfter(birth, today)) return false;
    
    // 100년 이상 과거 불가
    const hundredYearsAgo = new Date();
    hundredYearsAgo.setFullYear(today.getFullYear() - 100);
    if (isBefore(birth, hundredYearsAgo)) return false;
    
    return true;
  } catch (error) {
    return false;
  }
};

/**
 * 현재 아기 나이 계산 (개월)
 * @param {string} birthDate - 생년월일 (YYYY-MM-DD)
 * @returns {number} - 현재 나이 (개월)
 */
export const getCurrentAgeInMonths = (birthDate) => {
  try {
    const birth = new Date(birthDate);
    const today = new Date();
    
    const years = today.getFullYear() - birth.getFullYear();
    const months = today.getMonth() - birth.getMonth();
    
    return years * 12 + months;
  } catch (error) {
    return 0;
  }
};

export default {
  calculateDueDate,
  getDaysUntil,
  getDateStatus,
  formatToKorean,
  isThisWeek,
  isValidBirthDate,
  getCurrentAgeInMonths,
};

