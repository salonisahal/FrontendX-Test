import React, { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useFocusEffect } from '@react-navigation/native';
import { QuizResult } from '../types';
import { getResults } from '../data/store';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { formatResultDate } from '../utils';

export default function HistoryScreen() {
  const [results, setResults] = useState<QuizResult[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  useFocusEffect(useCallback(() => {
    setIsLoading(true);
    getResults()
      .then((items) => setResults([...items].sort((first, second) => new Date(second.completedAt).getTime() - new Date(first.completedAt).getTime())))
      .finally(() => setIsLoading(false));
  }, []));
  
  if (isLoading) return <SafeAreaView style={styles.safe}><StatusBar style="dark" /><ActivityIndicator color={colors.primary} size="large" /></SafeAreaView>;
  return <SafeAreaView style={styles.safe}><StatusBar style="dark" /><FlatList data={results} keyExtractor={(item) => item.id} renderItem={({ item }) => <View style={styles.row}><View style={styles.scoreBox}><Text style={styles.score}>{item.score}/{item.totalQuestions}</Text></View><View style={styles.copy}><Text style={styles.title}>{item.categoryTitle}</Text><Text style={styles.date}>{formatResultDate(item.completedAt)}</Text></View><Text style={styles.percent}>{Math.round((item.score / item.totalQuestions) * 100)}%</Text></View>} ListHeaderComponent={<View style={styles.header}><Text style={styles.heading}>Quiz history</Text><Text style={styles.subheading}>Your completed challenges, newest first.</Text></View>} ListEmptyComponent={<View style={styles.empty}><Text style={styles.emptyTitle}>No quizzes yet</Text><Text style={styles.emptyText}>Complete a category to see your results here.</Text></View>} ItemSeparatorComponent={() => <View style={styles.separator} />} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false} removeClippedSubviews={Platform.OS === 'android'} initialNumToRender={10} maxToRenderPerBatch={10} windowSize={5} /></SafeAreaView>;
}

const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.background, justifyContent: 'center', overflow: Platform.OS === 'web' ? 'hidden' : 'visible', maxHeight: Platform.OS === 'web' ? ('100vh' as any) : undefined }, content: { padding: s(4), paddingBottom: s(8), flexGrow: 1 }, header: { paddingTop: s(4), paddingBottom: s(6) }, heading: { fontFamily: 'Inter-Bold', fontSize: s(7), fontWeight: '700', lineHeight: s(8), letterSpacing: -0.5, color: colors.textPrimary }, subheading: { fontFamily: 'Inter-Regular', fontSize: s(4), fontWeight: '400', lineHeight: s(6), letterSpacing: 0.2, color: colors.textSecondary, marginTop: s(2) }, row: { minHeight: s(20), flexDirection: 'row', alignItems: 'center', padding: s(3), borderRadius: s(3), backgroundColor: colors.card }, scoreBox: { width: s(12), height: s(12), borderRadius: s(3), backgroundColor: colors.primaryLight, justifyContent: 'center', alignItems: 'center' }, score: { fontFamily: 'Inter-Bold', fontSize: s(3), fontWeight: '700', lineHeight: s(4), letterSpacing: -0.4, color: colors.primaryDark }, copy: { flex: 1, marginLeft: s(3) }, title: { fontFamily: 'Inter-SemiBold', fontSize: s(4), fontWeight: '600', lineHeight: s(6), letterSpacing: -0.4, color: colors.textPrimary }, date: { fontFamily: 'Inter-Regular', fontSize: s(3.5), fontWeight: '400', lineHeight: s(5), letterSpacing: 0.2, color: colors.textSecondary, marginTop: s(1) }, percent: { fontFamily: 'Inter-Bold', fontSize: s(4), fontWeight: '700', lineHeight: s(6), letterSpacing: -0.4, color: colors.success }, separator: { height: s(3) }, empty: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: s(8) }, emptyTitle: { fontFamily: 'Inter-SemiBold', fontSize: s(5), fontWeight: '600', lineHeight: s(6), letterSpacing: -0.4, color: colors.textPrimary }, emptyText: { fontFamily: 'Inter-Regular', fontSize: s(4), fontWeight: '400', lineHeight: s(6), letterSpacing: 0.2, color: colors.textSecondary, textAlign: 'center', marginTop: s(2) } });
