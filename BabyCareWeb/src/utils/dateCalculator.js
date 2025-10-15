// 날짜 계산 유틸리티
import { addMonths, format, differenceInDays, isBefore, isAfter, startOfDay } from 'date-fns';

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

export const getDaysUntil = (dueDate) => {
  try {
    const today = startOfDay(new Date());
    const due = startOfDay(new Date(dueDate));
    return differenceInDays(due, today);
  } catch (error) {
    return 0;
  }
};

export const getDateStatus = (date) => {
  const today = startOfDay(new Date());
  const targetDate = startOfDay(new Date(date));
  
  if (isBefore(targetDate, today)) return 'past';
  if (isAfter(targetDate, today)) return 'future';
  return 'today';
};

export const formatToKorean = (date) => {
  try {
    const d = new Date(date);
    return format(d, 'yyyy년 MM월 dd일');
  } catch (error) {
    return date;
  }
};

export const isThisWeek = (date) => {
  try {
    const today = new Date();
    const targetDate = new Date(date);
    const daysDiff = differenceInDays(targetDate, today);
    return daysDiff >= 0 && daysDiff <= 7;
  } catch (error) {
    return false;
  }
};

export const isValidBirthDate = (birthDate) => {
  try {
    const birth = new Date(birthDate);
    const today = new Date();
    if (isAfter(birth, today)) return false;
    const hundredYearsAgo = new Date();
    hundredYearsAgo.setFullYear(today.getFullYear() - 100);
    if (isBefore(birth, hundredYearsAgo)) return false;
    return true;
  } catch (error) {
    return false;
  }
};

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


