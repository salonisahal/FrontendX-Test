import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';
import { storage } from '../storage';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

type Props = NativeStackScreenProps<RootStackParamList, 'Settings'>;

const DARK_MODE_NOTIFICATIONS_KEY = 'dark_mode_notifications_enabled';

export default function SettingsScreen({ navigation }: Props) {
  const [darkModeNotificationsEnabled, setDarkModeNotificationsEnabled] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    storage.getItem(DARK_MODE_NOTIFICATIONS_KEY)
      .then((value) => setDarkModeNotificationsEnabled(value === 'true'))
      .finally(() => setIsLoading(false));
  }, []);

  const confirmNotificationChange = () => {
    const nextValue = !darkModeNotificationsEnabled;
    Alert.alert(
      nextValue ? 'Enable dark mode notifications?' : 'Disable dark mode notifications?',
      nextValue
        ? 'You will receive notifications when dark mode is available.'
        : 'You will no longer receive notifications about dark mode.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: nextValue ? 'Enable' : 'Disable',
          onPress: async () => {
            await storage.setItem(DARK_MODE_NOTIFICATIONS_KEY, String(nextValue));
            setDarkModeNotificationsEnabled(nextValue);
          },
        },
      ],
    );
  };

  if (isLoading) {
    return <SafeAreaView style={styles.safe}><StatusBar style="dark" /><ActivityIndicator color={colors.primary} size="large" /></SafeAreaView>;
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <View style={styles.content}>
        <Pressable
          accessibilityLabel="Go back"
          onPress={() => navigation.goBack()}
          android_ripple={{ color: 'rgba(0,0,0,0.08)', borderless: false }}
          style={({ pressed }) => [styles.backButton, pressed && Platform.select({ ios: styles.pressed, android: undefined, default: undefined })]}
        >
          <Ionicons name="chevron-back" size={s(6)} color={colors.primary} />
          <Text style={styles.backLabel}>Profile</Text>
        </Pressable>
        <Text style={styles.heading}>Settings</Text>
        <Text style={styles.subheading}>Manage how you hear from us.</Text>
        <Text style={styles.section}>NOTIFICATIONS</Text>
        <View style={styles.settingCard}>
          <View style={styles.settingCopy}>
            <View style={styles.icon}><Ionicons name="moon-outline" size={s(5)} color={colors.primary} /></View>
            <View style={styles.settingText}>
              <Text style={styles.settingTitle}>Dark mode notifications</Text>
              <Text style={styles.settingDescription}>Let me know when dark mode is available.</Text>
            </View>
          </View>
          <Pressable
            accessibilityLabel="Toggle dark mode notifications"
            accessibilityRole="switch"
            accessibilityState={{ checked: darkModeNotificationsEnabled }}
            onPress={confirmNotificationChange}
            android_ripple={{ color: 'rgba(0,0,0,0.08)', borderless: false }}
            style={({ pressed }) => [styles.toggle, darkModeNotificationsEnabled && styles.toggleEnabled, pressed && Platform.select({ ios: styles.pressed, android: undefined, default: undefined })]}
          >
            <View style={[styles.toggleThumb, darkModeNotificationsEnabled && styles.toggleThumbEnabled]} />
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background, justifyContent: 'center', overflow: Platform.select({ ios: 'visible', android: 'visible', default: 'hidden' }), maxHeight: Platform.select({ ios: undefined, android: undefined, default: '100vh' as never }) },
  content: { flex: 1, padding: s(4) },
  backButton: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', minHeight: s(10), marginTop: s(2), marginLeft: -s(2), paddingHorizontal: s(2) },
  backLabel: { fontFamily: 'Inter-SemiBold', fontSize: s(3.5), fontWeight: '600', lineHeight: s(5), color: colors.primary },
  heading: { fontFamily: 'Inter-Bold', fontSize: s(7), fontWeight: '700', lineHeight: s(8), letterSpacing: -0.5, color: colors.textPrimary, marginTop: s(4) },
  subheading: { fontFamily: 'Inter-Regular', fontSize: s(4), fontWeight: '400', lineHeight: s(6), letterSpacing: 0.2, color: colors.textSecondary, marginTop: s(2) },
  section: { fontFamily: 'Inter-SemiBold', fontSize: s(3), fontWeight: '600', lineHeight: s(4), letterSpacing: 1.2, color: colors.textSecondary, marginTop: s(8), marginBottom: s(2) },
  settingCard: { borderRadius: s(3), backgroundColor: colors.card, padding: s(4), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: s(3), ...Platform.select({ ios: { shadowColor: colors.shadowColor, shadowOffset: { width: 0, height: s(0.5) }, shadowOpacity: 0.1, shadowRadius: s(1.5) }, android: { elevation: s(1) }, default: {} }) },
  settingCopy: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: s(3) },
  icon: { width: s(10), height: s(10), borderRadius: s(3), backgroundColor: colors.primaryLight, alignItems: 'center', justifyContent: 'center' },
  settingText: { flex: 1 },
  settingTitle: { fontFamily: 'Inter-SemiBold', fontSize: s(4), fontWeight: '600', lineHeight: s(5), letterSpacing: -0.4, color: colors.textPrimary },
  settingDescription: { fontFamily: 'Inter-Regular', fontSize: s(3.25), fontWeight: '400', lineHeight: s(4.5), letterSpacing: 0.2, color: colors.textSecondary, marginTop: s(1) },
  toggle: { width: s(13), height: s(7), borderRadius: s(4), padding: s(0.75), backgroundColor: colors.textDisabled, justifyContent: 'center' },
  toggleEnabled: { backgroundColor: colors.primary },
  toggleThumb: { width: s(5.5), height: s(5.5), borderRadius: s(3), backgroundColor: colors.surface },
  toggleThumbEnabled: { alignSelf: 'flex-end' },
  pressed: { opacity: 0.72 },
});
