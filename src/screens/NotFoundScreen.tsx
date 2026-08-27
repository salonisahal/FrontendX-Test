import React from 'react';
import { Platform, Pressable, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

export default function NotFoundScreen() {
  const navigation = useNavigation();
  return <SafeAreaView style={styles.safe}><Text style={styles.text}>Screen not found</Text><Pressable onPress={() => navigation.goBack()} android_ripple={{ color: 'rgba(0,0,0,0.08)' }} style={({ pressed }) => [styles.button, pressed && Platform.OS === 'ios' && styles.pressed]}><Text style={styles.buttonText}>Go back</Text></Pressable></SafeAreaView>;
}

const styles = StyleSheet.create({ safe: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background, overflow: Platform.OS === 'web' ? 'hidden' : 'visible', maxHeight: Platform.OS === 'web' ? ('100vh' as any) : undefined }, text: { fontFamily: 'Inter-SemiBold', fontSize: s(5), fontWeight: '600', lineHeight: s(6), letterSpacing: -0.4, color: colors.textPrimary }, button: { height: s(12), paddingHorizontal: s(6), alignItems: 'center', justifyContent: 'center', borderRadius: s(2), backgroundColor: colors.primary, marginTop: s(4) }, buttonText: { fontFamily: 'Inter-SemiBold', fontSize: s(4), fontWeight: '600', lineHeight: s(5), letterSpacing: 0.2, color: colors.textInverse }, pressed: { opacity: 0.7 } });
