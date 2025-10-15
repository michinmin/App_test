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
  Platform,
} from 'react-native';
import { useApp } from '../context/AppContext';
import { clearAllData } from '../utils/storage';
import COLORS from '../constants/colors';

const SettingsScreen = ({ navigation }) => {
  const { childrenList, notificationsEnabled, toggleNotifications } = useApp();
  const [permissionStatus, setPermissionStatus] = useState(null);
  const isWeb = Platform.OS === 'web';

  useEffect(() => {
    checkNotificationPermission();
  }, []);

  const checkNotificationPermission = async () => {
    if (isWeb) {
      setPermissionStatus('web');
      return;
    }
    
    try {
      const Notifications = await import('expo-notifications');
      const settings = await Notifications.getPermissionsAsync();
      setPermissionStatus(settings.status);
    } catch (error) {
      console.error('권한 확인 오류:', error);
    }
  };

  const handleToggleNotifications = async (value) => {
    if (isWeb) {
      Alert.alert('알림 미지원', '웹에서는 알림 기능이 지원되지 않습니다.');
      return;
    }
    await toggleNotifications(value);
  };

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
      <View style={styles.header}>
        <Text style={styles.title}>⚙️ 설정</Text>
        <Text style={styles.subtitle}>앱 설정 및 정보</Text>
      </View>

      {!isWeb && (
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
        </View>
      )}

      {isWeb && (
        <View style={styles.section}>
          <View style={styles.warningBox}>
            <Text style={styles.warningText}>
              ℹ️ 웹 버전에서는 알림 기능이 지원되지 않습니다.
            </Text>
            <Text style={styles.warningSubtext}>
              모바일 앱에서 알림을 받으실 수 있습니다.
            </Text>
          </View>
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>정보</Text>
        
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>등록된 자녀</Text>
          <Text style={styles.infoValue}>{childrenList.length}명 / 2명</Text>
        </View>

        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>플랫폼</Text>
          <Text style={styles.infoValue}>{Platform.OS}</Text>
        </View>

        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>앱 버전</Text>
          <Text style={styles.infoValue}>1.0.0</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>데이터 관리</Text>
        
        <TouchableOpacity style={styles.dangerButton} onPress={handleResetData}>
          <Text style={styles.dangerIcon}>🗑️</Text>
          <Text style={styles.dangerButtonText}>모든 데이터 초기화</Text>
        </TouchableOpacity>
      </View>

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
  },
  warningText: {
    fontSize: 14,
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  warningSubtext: {
    fontSize: 12,
    color: COLORS.textSecondary,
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


