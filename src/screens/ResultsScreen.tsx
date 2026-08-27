import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { PrimaryButton } from '../components/PrimaryButton';

type Props = NativeStackScreenProps<RootStackParamList, 'Results'>;

export default function ResultsScreen({ route, navigation }: Props) {
  const { categoryId, score, totalQuestions } = route.params;
  const percentage = Math.round((score / totalQuestions) * 100);
  const message = percentage >= 80 ? 'Excellent work!' : percentage >= 60 ? 'Nice effort!' : 'Keep practicing!';
  return <SafeAreaView style={styles.safe}><StatusBar style="dark" /><View style={styles.content}><View style={styles.badge}><Ionicons name="trophy" size={s(10)} color={colors.warning} /></View><Text style={styles.eyebrow}>QUIZ COMPLETE</Text><Text style={styles.title}>{message}</Text><Text style={styles.summary}>You completed the quiz with a score of</Text><View style={styles.scoreCircle}><Text style={styles.score}>{percentage}%</Text></View><Text style={styles.scoreDetail}>{score} correct out of {totalQuestions} questions</Text><View style={styles.actions}><PrimaryButton label="Retake quiz" onPress={() => navigation.replace('Quiz', { categoryId })} /><PrimaryButton label="View history" variant="secondary" onPress={() => navigation.reset({ index: 0, routes: [{ name: 'MainTabs', state: { routes: [{ name: 'History' }] } }] })} /><PrimaryButton label="Back to home" variant="secondary" onPress={() => navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] })} /></View></View></SafeAreaView>;
}

const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.background, overflow: Platform.OS === 'web' ? 'hidden' : 'visible', maxHeight: Platform.OS === 'web' ? ('100vh' as any) : undefined }, content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: s(5) }, badge: { width: s(20), height: s(20), borderRadius: s(10), alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primaryLight }, eyebrow: { fontFamily: 'Inter-SemiBold', fontSize: s(3), fontWeight: '600', lineHeight: s(4), letterSpacing: 1.2, color: colors.primary, marginTop: s(6) }, title: { fontFamily: 'Inter-Bold', fontSize: s(8), fontWeight: '700', lineHeight: s(10), letterSpacing: -0.5, color: colors.textPrimary, marginTop: s(2) }, summary: { fontFamily: 'Inter-Regular', fontSize: s(4), fontWeight: '400', lineHeight: s(6), letterSpacing: 0.2, color: colors.textSecondary, textAlign: 'center', marginTop: s(2) }, scoreCircle: { width: s(34), height: s(34), borderRadius: s(17), alignItems: 'center', justifyContent: 'center', borderWidth: s(2), borderColor: colors.primary, backgroundColor: colors.surface, marginTop: s(6) }, score: { fontFamily: 'Inter-Bold', fontSize: s(9), fontWeight: '700', lineHeight: s(11), letterSpacing: -0.5, color: colors.primary }, scoreDetail: { fontFamily: 'Inter-SemiBold', fontSize: s(4), fontWeight: '600', lineHeight: s(6), letterSpacing: 0.2, color: colors.textPrimary, marginTop: s(4) }, actions: { alignSelf: 'stretch', gap: s(3), marginTop: s(8) } });
