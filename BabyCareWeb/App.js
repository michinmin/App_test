// App.js - 앱 진입점 (웹/모바일 호환)
import React, { useEffect, useState } from 'react';
import { Text, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Firebase
import './src/config/firebase';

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

// 알림 설정 (모바일만)
if (Platform.OS !== 'web') {
  import('expo-notifications').then((Notifications) => {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
      }),
    });
  });
}

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Tab Icon Component
const TabIcon = ({ emoji, color }) => {
  return (
    <Text style={{ fontSize: 24, opacity: color === COLORS.primary ? 1 : 0.5 }}>
      {emoji}
    </Text>
  );
};

// Bottom Tab Navigator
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

// Root Navigator
function RootNavigator() {
  const { childrenList, loading } = useApp();
  const [initialRoute, setInitialRoute] = useState(null);

  useEffect(() => {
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

  if (loading || !initialRoute) {
    return null;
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
    // 알림 권한 요청 (모바일만)
    if (Platform.OS !== 'web') {
      requestNotificationPermissions();

      import('expo-notifications').then((Notifications) => {
        const subscription = Notifications.addNotificationReceivedListener((notification) => {
          console.log('알림 수신:', notification);
        });

        const responseSubscription = Notifications.addNotificationResponseReceivedListener(
          (response) => {
            console.log('알림 클릭:', response);
          }
        );

        return () => {
          subscription.remove();
          responseSubscription.remove();
        };
      });
    }
  }, []);

  const requestNotificationPermissions = async () => {
    try {
      const Notifications = await import('expo-notifications');
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;

      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      if (finalStatus !== 'granted') {
        console.log('알림 권한이 거부되었습니다.');
      }
    } catch (error) {
      console.error('알림 권한 요청 오류:', error);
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


