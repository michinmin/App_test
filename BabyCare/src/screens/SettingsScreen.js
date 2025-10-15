// 설정 화면
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Switch,
  TouchableOpacity,
  Alert,
  Linking,
} from 'react-native';
import * as Notifications from 'expo-notifications';
import { useApp } from '../context/AppContext';
import { clearAllData } from '../utils/storage';
import COLORS from '../constants/colors';

const SettingsScreen = ({ navigation }) => {
  const { childrenList, notificationsEnabled, toggleNotifications } = useApp();
  const [permissionStatus, setPermissionStatus] = useState(null);

  // 알림 권한 확인
  useEffect(() => {
    checkNotificationPermission();
  }, []);

  const checkNotificationPermission = async () => {
    const settings = await Notifications.getPermissionsAsync();
    setPermissionStatus(settings.status);
  };

  // 알림 권한 요청
  const requestNotificationPermission = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    setPermissionStatus(status);

    if (status !== 'granted') {
      Alert.alert(
        '알림 권한 필요',
        '일정 알림을 받으려면 알림 권한이 필요합니다.\n설정에서 권한을 허용해주세요.',
        [
          { text: '취소', style: 'cancel' },
          { text: '설정 열기', onPress: () => Linking.openSettings() },
        ]
      );
    }
  };

  // 알림 토글
  const handleToggleNotifications = async (value) => {
    if (value && permissionStatus !== 'granted') {
      await requestNotificationPermission();
      return;
    }
    await toggleNotifications(value);
  };

  // 데이터 초기화
  const handleResetData = () => {
    Alert.alert(
      '데이터 초기화',
      '모든 데이터가 삭제됩니다.\n이 작업은 되돌릴 수 없습니다.',
      [
        { text: '취소', style: 'cancel' },
        {
          text: '초기화',
          style: 'destructive',
          onPress: async () => {
            const success = await clearAllData();
            if (success) {
              Alert.alert('완료', '데이터가 초기화되었습니다.', [
                {
                  text: '확인',
                  onPress: () => navigation.replace('Onboarding'),
                },
              ]);
            } else {
              Alert.alert('오류', '데이터 초기화에 실패했습니다.');
            }
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* 헤더 */}
      <View style={styles.header}>
        <Text style={styles.title}>⚙️ 설정</Text>
        <Text style={styles.subtitle}>앱 설정 및 정보</Text>
      </View>

      {/* 알림 설정 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>알림</Text>
        
        <View style={styles.settingItem}>
          <View style={styles.settingLeft}>
            <Text style={styles.settingIcon}>🔔</Text>
            <View style={styles.settingTextContainer}>
              <Text style={styles.settingLabel}>일정 알림</Text>
              <Text style={styles.settingDescription}>
                하루 전과 당일 오전 9시에 알림
              </Text>
            </View>
          </View>
          <Switch
            value={notificationsEnabled}
            onValueChange={handleToggleNotifications}
            trackColor={{ false: COLORS.border, true: COLORS.primary + '80' }}
            thumbColor={notificationsEnabled ? COLORS.primary : COLORS.textLight}
          />
        </View>

        {permissionStatus !== 'granted' && (
          <View style={styles.warningBox}>
            <Text style={styles.warningText}>
              ⚠️ 알림 권한이 허용되지 않았습니다.
            </Text>
            <TouchableOpacity
              style={styles.warningButton}
              onPress={() => Linking.openSettings()}
            >
              <Text style={styles.warningButtonText}>설정에서 허용하기</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* 정보 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>정보</Text>
        
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>등록된 자녀</Text>
          <Text style={styles.infoValue}>{childrenList.length}명 / 2명</Text>
        </View>

        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>앱 버전</Text>
          <Text style={styles.infoValue}>1.0.0</Text>
        </View>
      </View>

      {/* 데이터 관리 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>데이터 관리</Text>
        
        <TouchableOpacity style={styles.dangerButton} onPress={handleResetData}>
          <Text style={styles.dangerIcon}>🗑️</Text>
          <Text style={styles.dangerButtonText}>모든 데이터 초기화</Text>
        </TouchableOpacity>
      </View>

      {/* 앱 소개 */}
      <View style={styles.aboutBox}>
        <Text style={styles.aboutTitle}>BabyCare MVP</Text>
        <Text style={styles.aboutText}>
          우리 아이의 예방접종과 건강검진 일정을{'\n'}
          쉽고 편리하게 관리하는 앱입니다.
        </Text>
        <Text style={styles.aboutText}>
          📱 Made with React Native & Expo
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 16,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    fontSize: 28,
    marginRight: 12,
  },
  settingTextContainer: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  warningBox: {
    backgroundColor: COLORS.warning + '20',
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
  },
  warningText: {
    fontSize: 14,
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  warningButton: {
    backgroundColor: COLORS.warning,
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
  },
  warningButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
  },
  infoLabel: {
    fontSize: 16,
    color: COLORS.textPrimary,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.primary,
  },
  dangerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.danger + '15',
    borderWidth: 2,
    borderColor: COLORS.danger,
    borderRadius: 12,
    padding: 16,
  },
  dangerIcon: {
    fontSize: 20,
    marginRight: 8,
  },
  dangerButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.danger,
  },
  aboutBox: {
    backgroundColor: COLORS.pastelBeige + '40',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  aboutTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  aboutText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 8,
  },
});

export default SettingsScreen;

