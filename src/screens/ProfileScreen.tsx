import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';
import { logout } from '../data/store';
import { storage } from '../storage';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { PrimaryButton } from '../components/PrimaryButton';

export default function ProfileScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => { storage.getItem('auth_token').then((value) => { if (value) { const session = JSON.parse(value) as { name: string; email: string }; setName(session.name); setEmail(session.email); } }).finally(() => setIsLoading(false)); }, []);
  const confirmLogout = () => Alert.alert('Log out?', 'You will need to sign in again to continue.', [{ text: 'Cancel', style: 'cancel' }, { text: 'Log out', style: 'destructive', onPress: async () => { await logout(); navigation.reset({ index: 0, routes: [{ name: 'Login' }] }); } }]);
  if (isLoading) return <SafeAreaView style={styles.safe}><StatusBar style="dark" /><ActivityIndicator color={colors.primary} size="large" /></SafeAreaView>;
  return <SafeAreaView style={styles.safe}><StatusBar style="dark" /><View style={styles.content}><Text style={styles.heading}>Profile</Text><View style={styles.profileCard}><View style={styles.avatar}><Ionicons name="person" size={s(8)} color={colors.textInverse} /></View><Text style={styles.name}>{name}</Text><Text style={styles.email}>{email}</Text></View><Text style={styles.section}>ACCOUNT</Text><View style={styles.infoCard}><View style={styles.infoRow}><Ionicons name="mail-outline" size={s(5)} color={colors.primary} /><View><Text style={styles.infoLabel}>Email address</Text><Text style={styles.infoValue}>{email}</Text></View></View></View><View style={styles.logout}><PrimaryButton label="Log out" variant="secondary" onPress={confirmLogout} /></View></View></SafeAreaView>;
}

const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.background, justifyContent: 'center', overflow: Platform.OS === 'web' ? 'hidden' : 'visible', maxHeight: Platform.OS === 'web' ? ('100vh' as any) : undefined }, content: { flex: 1, padding: s(4) }, heading: { fontFamily: 'Inter-Bold', fontSize: s(7), fontWeight: '700', lineHeight: s(8), letterSpacing: -0.5, color: colors.textPrimary, paddingTop: s(4) }, profileCard: { alignItems: 'center', backgroundColor: colors.card, borderRadius: s(3), padding: s(6), marginTop: s(6), ...Platform.select({ ios: { shadowColor: colors.shadowColor, shadowOffset: { width: 0, height: s(0.5) }, shadowOpacity: 0.1, shadowRadius: s(1.5) }, android: { elevation: s(1) }, default: {} }) }, avatar: { width: s(20), height: s(20), borderRadius: s(10), backgroundColor: colors.primary, justifyContent: 'center', alignItems: 'center' }, name: { fontFamily: 'Inter-Bold', fontSize: s(5), fontWeight: '700', lineHeight: s(6), letterSpacing: -0.4, color: colors.textPrimary, marginTop: s(3) }, email: { fontFamily: 'Inter-Regular', fontSize: s(3.5), fontWeight: '400', lineHeight: s(5), letterSpacing: 0.2, color: colors.textSecondary, marginTop: s(1) }, section: { fontFamily: 'Inter-SemiBold', fontSize: s(3), fontWeight: '600', lineHeight: s(4), letterSpacing: 1.2, color: colors.textSecondary, marginTop: s(6), marginBottom: s(2) }, infoCard: { borderRadius: s(3), backgroundColor: colors.card, padding: s(4) }, infoRow: { flexDirection: 'row', alignItems: 'center', gap: s(3) }, infoLabel: { fontFamily: 'Inter-Regular', fontSize: s(3), fontWeight: '400', lineHeight: s(4), letterSpacing: 0.2, color: colors.textSecondary }, infoValue: { fontFamily: 'Inter-SemiBold', fontSize: s(3.5), fontWeight: '600', lineHeight: s(5), letterSpacing: 0.2, color: colors.textPrimary, marginTop: s(1) }, logout: { marginTop: 'auto', marginBottom: s(4) } });
