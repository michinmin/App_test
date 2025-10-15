// 온보딩 화면 (자녀 등록)
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Platform,
  Alert,
  KeyboardAvoidingView,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { format } from 'date-fns';
import { useApp } from '../context/AppContext';
import { isValidBirthDate } from '../utils/dateCalculator';
import COLORS from '../constants/colors';

const OnboardingScreen = ({ navigation }) => {
  const { childrenList, addChild } = useApp();
  const [name, setName] = useState('');
  const [birthDate, setBirthDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [loading, setLoading] = useState(false);

  // 자녀 등록 제한 확인 (최대 2명)
  const canAddChild = childrenList.length < 2;

  // 이름 유효성 검사
  const isNameValid = () => {
    return name.trim().length >= 2 && name.trim().length <= 10;
  };

  // 자녀 등록 처리
  const handleAddChild = async () => {
    // 유효성 검사
    if (!isNameValid()) {
      Alert.alert('입력 오류', '이름은 2~10자 사이로 입력해주세요.');
      return;
    }

    if (!isValidBirthDate(format(birthDate, 'yyyy-MM-dd'))) {
      Alert.alert('입력 오류', '올바른 생년월일을 입력해주세요.');
      return;
    }

    if (!canAddChild) {
      Alert.alert('등록 제한', '최대 2명까지만 등록 가능합니다.');
      return;
    }

    try {
      setLoading(true);
      await addChild(name.trim(), format(birthDate, 'yyyy-MM-dd'));
      
      Alert.alert('등록 완료', `${name}의 정보가 등록되었습니다.`, [
        {
          text: '확인',
          onPress: () => navigation.replace('Main'),
        },
      ]);
    } catch (error) {
      Alert.alert('오류', '자녀 등록 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  // 날짜 선택 핸들러
  const onDateChange = (event, selectedDate) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setBirthDate(selectedDate);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* 헤더 */}
        <View style={styles.header}>
          <Text style={styles.headerIcon}>👶</Text>
          <Text style={styles.title}>BabyCare에 오신 것을 환영합니다</Text>
          <Text style={styles.subtitle}>
            우리 아이의 예방접종과 건강검진 일정을{'\n'}쉽고 편리하게 관리하세요
          </Text>
        </View>

        {/* 폼 */}
        <View style={styles.form}>
          <Text style={styles.label}>자녀 이름</Text>
          <TextInput
            style={styles.input}
            placeholder="예: 김아기"
            value={name}
            onChangeText={setName}
            maxLength={10}
            autoCapitalize="words"
            placeholderTextColor={COLORS.textLight}
          />

          <Text style={styles.label}>생년월일</Text>
          <TouchableOpacity
            style={styles.dateButton}
            onPress={() => setShowDatePicker(true)}
          >
            <Text style={styles.dateButtonText}>
              {format(birthDate, 'yyyy년 MM월 dd일')}
            </Text>
            <Text style={styles.dateButtonIcon}>📅</Text>
          </TouchableOpacity>

          {showDatePicker && (
            <DateTimePicker
              value={birthDate}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={onDateChange}
              maximumDate={new Date()}
              minimumDate={new Date(1920, 0, 1)}
            />
          )}

          {/* 등록 버튼 */}
          <TouchableOpacity
            style={[
              styles.submitButton,
              (!isNameValid() || loading) && styles.submitButtonDisabled,
            ]}
            onPress={handleAddChild}
            disabled={!isNameValid() || loading}
          >
            <Text style={styles.submitButtonText}>
              {loading ? '등록 중...' : '등록하기'}
            </Text>
          </TouchableOpacity>

          {/* 안내 문구 */}
          <View style={styles.infoBox}>
            <Text style={styles.infoText}>💡 최대 2명까지 등록 가능합니다</Text>
            <Text style={styles.infoText}>
              📱 등록 후 자동으로 일정이 생성됩니다
            </Text>
          </View>

          {/* 이미 자녀가 있으면 홈으로 가기 */}
          {childrenList.length > 0 && (
            <TouchableOpacity
              style={styles.skipButton}
              onPress={() => navigation.replace('Main')}
            >
              <Text style={styles.skipButtonText}>홈으로 가기</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 40,
  },
  headerIcon: {
    fontSize: 80,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  form: {
    flex: 1,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    backgroundColor: COLORS.cardBackground,
    borderWidth: 2,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: COLORS.textPrimary,
  },
  dateButton: {
    backgroundColor: COLORS.cardBackground,
    borderWidth: 2,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateButtonText: {
    fontSize: 16,
    color: COLORS.textPrimary,
  },
  dateButtonIcon: {
    fontSize: 20,
  },
  submitButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    marginTop: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  submitButtonDisabled: {
    backgroundColor: COLORS.textLight,
    shadowOpacity: 0,
    elevation: 0,
  },
  submitButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },
  infoBox: {
    backgroundColor: COLORS.pastelBeige + '40',
    borderRadius: 12,
    padding: 16,
    marginTop: 20,
  },
  infoText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  skipButton: {
    marginTop: 16,
    padding: 12,
    alignItems: 'center',
  },
  skipButtonText: {
    fontSize: 16,
    color: COLORS.secondary,
    fontWeight: '600',
  },
});

export default OnboardingScreen;

