// App.js - 앱 진입점
import React, { useEffect, useState } from 'react';
import { Text } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import * as Notifications from 'expo-notifications';

// Context
import { AppProvider, useApp } from './src/context/AppContext';

// Screens
import OnboardingScreen from './src/screens/OnboardingScreen';
import HomeScreen, { ChildSchedulesScreen } from './src/screens/HomeScreen';
import CalendarScreen from './src/screens/CalendarScreen';
import SettingsScreen from './src/screens/SettingsScreen';

// Utils
import { isFirstLaunch } from './src/utils/storage';
import COLORS from './src/constants/colors';

// 알림 핸들러 설정
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

// Stack Navigator
const Stack = createStackNavigator();
// Tab Navigator
const Tab = createBottomTabNavigator();

// Bottom Tab Navigator (메인 화면들)
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textLight,
        tabBarStyle: {
          backgroundColor: COLORS.cardBackground,
          borderTopColor: COLORS.border,
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        headerStyle: {
          backgroundColor: COLORS.cardBackground,
          elevation: 0,
          shadowOpacity: 0,
        },
        headerTintColor: COLORS.textPrimary,
        headerTitleStyle: {
          fontWeight: '700',
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: '홈',
          headerShown: false,
          tabBarIcon: ({ color }) => <TabIcon emoji="🏠" color={color} />,
        }}
      />
      <Tab.Screen
        name="Calendar"
        component={CalendarScreen}
        options={{
          title: '달력',
          headerShown: false,
          tabBarIcon: ({ color }) => <TabIcon emoji="📅" color={color} />,
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          title: '설정',
          headerShown: false,
          tabBarIcon: ({ color }) => <TabIcon emoji="⚙️" color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}

// Tab Icon Component (이모지)
const TabIcon = ({ emoji, color }) => {
  return (
    <Text style={{ fontSize: 24, opacity: color === COLORS.primary ? 1 : 0.5 }}>
      {emoji}
    </Text>
  );
};

// Root Navigator
function RootNavigator() {
  const { childrenList, loading } = useApp();
  const [initialRoute, setInitialRoute] = useState(null);

  useEffect(() => {
    // 초기 화면 결정
    const determineInitialRoute = async () => {
      const isFirst = await isFirstLaunch();
      
      if (isFirst || childrenList.length === 0) {
        setInitialRoute('Onboarding');
      } else {
        setInitialRoute('Main');
      }
    };

    if (!loading) {
      determineInitialRoute();
    }
  }, [loading, childrenList]);

  // 로딩 중이거나 초기 화면을 아직 결정하지 못한 경우
  if (loading || !initialRoute) {
    return null; // 또는 로딩 스플래시 화면
  }

  return (
    <Stack.Navigator
      initialRouteName={initialRoute}
      screenOptions={{
        headerStyle: {
          backgroundColor: COLORS.cardBackground,
        },
        headerTintColor: COLORS.textPrimary,
        headerTitleStyle: {
          fontWeight: '700',
        },
      }}
    >
      <Stack.Screen
        name="Onboarding"
        component={OnboardingScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Main"
        component={MainTabs}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ChildSchedules"
        component={ChildSchedulesScreen}
        options={{
          title: '일정',
          headerBackTitleVisible: false,
        }}
      />
    </Stack.Navigator>
  );
}

// Main App Component
export default function App() {
  useEffect(() => {
    // 알림 권한 요청
    requestNotificationPermissions();

    // 알림 이벤트 리스너
    const subscription = Notifications.addNotificationReceivedListener((notification) => {
      console.log('알림 수신:', notification);
    });

    const responseSubscription = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        console.log('알림 클릭:', response);
        // 여기서 알림 클릭 시 특정 화면으로 이동할 수 있음
      }
    );

    return () => {
      subscription.remove();
      responseSubscription.remove();
    };
  }, []);

  // 알림 권한 요청
  const requestNotificationPermissions = async () => {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      console.log('알림 권한이 거부되었습니다.');
    }
  };

  return (
    <AppProvider>
      <NavigationContainer>
        <StatusBar style="dark" />
        <RootNavigator />
      </NavigationContainer>
    </AppProvider>
  );
}

