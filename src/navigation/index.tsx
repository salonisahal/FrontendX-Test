import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Platform, StyleSheet, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { storage } from '../storage';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import QuizScreen from '../screens/QuizScreen';
import ResultsScreen from '../screens/ResultsScreen';
import HistoryScreen from '../screens/HistoryScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import LeaderboardScreen from '../screens/LeaderboardScreen';
import NotFoundScreen from '../screens/NotFoundScreen';

export type RootStackParamList = { Login: undefined; MainTabs: undefined; Quiz: { categoryId: string }; Results: { resultId: string; categoryId: string; score: number; totalQuestions: number }; Settings: undefined; Leaderboard: undefined; NotFound: undefined };
export type MainTabParamList = { Home: undefined; History: undefined; Profile: undefined };
const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();
function MainTabs() { return <Tab.Navigator screenOptions={({ route }) => ({ headerShown: false, tabBarIcon: ({ color, size }) => <Ionicons name={route.name === 'Home' ? 'home' : route.name === 'History' ? 'time' : 'person'} size={size} color={color} />, tabBarStyle: styles.tab, tabBarActiveTintColor: colors.primary, tabBarInactiveTintColor: colors.textSecondary, tabBarLabelStyle: styles.tabLabel })}><Tab.Screen name="Home" component={HomeScreen} /><Tab.Screen name="History" component={HistoryScreen} /><Tab.Screen name="Profile" component={ProfileScreen} /></Tab.Navigator>; }
export function RootNavigator() { const [ready, setReady] = useState(false); const [initialRoute, setInitialRoute] = useState<'Login' | 'MainTabs'>('Login'); useEffect(() => { storage.getItem('auth_token').then((value) => setInitialRoute(value ? 'MainTabs' : 'Login')).finally(() => setReady(true)); }, []); if (!ready) return <View style={styles.loading}><ActivityIndicator color={colors.primary} size="large" /></View>; return <Stack.Navigator initialRouteName={initialRoute} screenOptions={{ headerStyle: { backgroundColor: colors.surface, ...Platform.select({ android: { elevation: s(1) }, ios: {}, default: {} }) }, headerTitleStyle: styles.headerTitle, headerTintColor: colors.primary, headerBackTitleVisible: false, headerShadowVisible: true }}><Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} /><Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} /><Stack.Screen name="Quiz" component={QuizScreen} options={{ headerShown: false }} /><Stack.Screen name="Results" component={ResultsScreen} options={{ headerShown: false }} /><Stack.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false }} /><Stack.Screen name="Leaderboard" component={LeaderboardScreen} options={{ headerShown: false }} /><Stack.Screen name="NotFound" component={NotFoundScreen} options={{ headerShown: false }} /></Stack.Navigator>; }
const styles = StyleSheet.create({ loading: { flex: 1, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center' }, headerTitle: { fontFamily: 'Inter-SemiBold', fontWeight: '600', fontSize: s(4.25), color: colors.textPrimary, letterSpacing: Platform.select({ ios: -0.4, android: 0, default: 0 }) }, tab: { backgroundColor: colors.surface, borderTopColor: colors.border, borderTopWidth: StyleSheet.hairlineWidth, height: Platform.select({ ios: s(21), android: s(15), default: s(15) }), paddingBottom: Platform.select({ ios: s(7), android: s(2), default: s(2) }), paddingTop: s(2), ...Platform.select({ android: { elevation: s(2) }, ios: {}, default: {} }) }, tabLabel: { fontFamily: 'Inter-Medium', fontSize: s(2.75), fontWeight: '500', letterSpacing: 0.2 } });
