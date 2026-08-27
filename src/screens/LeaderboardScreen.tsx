import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';
import { getResults } from '../data/store';
import { QuizResult } from '../types';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

type Props = NativeStackScreenProps<RootStackParamList, 'Leaderboard'>;

function compareScores(first: QuizResult, second: QuizResult) {
  const scoreDifference = (second.score / second.totalQuestions) - (first.score / first.totalQuestions);
  if (scoreDifference !== 0) return scoreDifference;
  return new Date(second.completedAt).getTime() - new Date(first.completedAt).getTime();
}

export default function LeaderboardScreen({ navigation }: Props) {
  const [scores, setScores] = useState<QuizResult[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getResults()
      .then((results) => setScores([...results].sort(compareScores).slice(0, 5)))
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) {
    return <SafeAreaView style={styles.safe}><StatusBar style="dark" /><ActivityIndicator color={colors.primary} size="large" /></SafeAreaView>;
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <FlatList
        data={scores}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => {
          const percentage = Math.round((item.score / item.totalQuestions) * 100);
          return <View style={styles.row}><View style={[styles.rank, index < 3 && styles.topRank]}><Text style={[styles.rankText, index < 3 && styles.topRankText]}>{index + 1}</Text></View><View style={styles.scoreCopy}><Text style={styles.category}>{item.categoryTitle}</Text><Text style={styles.detail}>{item.score} of {item.totalQuestions} correct</Text></View><Text style={styles.percentage}>{percentage}%</Text></View>;
        }}
        ListHeaderComponent={<View style={styles.header}><Pressable accessibilityLabel="Go back" onPress={() => navigation.goBack()} android_ripple={{ color: 'rgba(0,0,0,0.08)', borderless: false }} style={({ pressed }) => [styles.backButton, pressed && Platform.select({ ios: styles.pressed, android: undefined, default: undefined })]}><Ionicons name="chevron-back" size={s(6)} color={colors.primary} /><Text style={styles.backLabel}>Home</Text></Pressable><View style={styles.titleRow}><View style={styles.trophy}><Ionicons name="trophy" size={s(6)} color={colors.warning} /></View><View style={styles.titleCopy}><Text style={styles.heading}>Leaderboard</Text><Text style={styles.subheading}>Your top five quiz scores.</Text></View></View></View>}
        ListEmptyComponent={<View style={styles.empty}><Ionicons name="trophy-outline" size={s(10)} color={colors.textDisabled} /><Text style={styles.emptyTitle}>No scores yet</Text><Text style={styles.emptyText}>Complete a quiz to earn your place on the leaderboard.</Text></View>}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={Platform.select({ ios: false, android: true, default: false })}
        initialNumToRender={5}
        maxToRenderPerBatch={5}
        windowSize={5}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background, justifyContent: 'center', overflow: Platform.select({ ios: 'visible', android: 'visible', default: 'hidden' }), maxHeight: Platform.select({ ios: undefined, android: undefined, default: '100vh' as never }) },
  content: { padding: s(4), paddingBottom: s(8), flexGrow: 1 },
  header: { paddingTop: s(2), paddingBottom: s(6) },
  backButton: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', minHeight: s(10), marginLeft: -s(2), paddingHorizontal: s(2) },
  backLabel: { fontFamily: 'Inter-SemiBold', fontSize: s(3.5), fontWeight: '600', lineHeight: s(5), color: colors.primary },
  titleRow: { flexDirection: 'row', alignItems: 'center', marginTop: s(4), gap: s(3) },
  trophy: { width: s(13), height: s(13), borderRadius: s(3), alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primaryLight },
  titleCopy: { flex: 1 },
  heading: { fontFamily: 'Inter-Bold', fontSize: s(7), fontWeight: '700', lineHeight: s(8), letterSpacing: -0.5, color: colors.textPrimary },
  subheading: { fontFamily: 'Inter-Regular', fontSize: s(3.75), fontWeight: '400', lineHeight: s(5), letterSpacing: 0.2, color: colors.textSecondary, marginTop: s(1) },
  row: { minHeight: s(19), flexDirection: 'row', alignItems: 'center', padding: s(3), borderRadius: s(3), backgroundColor: colors.card, gap: s(3), ...Platform.select({ ios: { shadowColor: colors.shadowColor, shadowOffset: { width: 0, height: s(0.5) }, shadowOpacity: 0.08, shadowRadius: s(1) }, android: { elevation: s(1) }, default: {} }) },
  rank: { width: s(9), height: s(9), borderRadius: s(4.5), alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primaryLight },
  topRank: { backgroundColor: colors.warning },
  rankText: { fontFamily: 'Inter-Bold', fontSize: s(3.5), fontWeight: '700', lineHeight: s(4), color: colors.primaryDark },
  topRankText: { color: colors.textInverse },
  scoreCopy: { flex: 1 },
  category: { fontFamily: 'Inter-SemiBold', fontSize: s(4), fontWeight: '600', lineHeight: s(5), letterSpacing: -0.4, color: colors.textPrimary },
  detail: { fontFamily: 'Inter-Regular', fontSize: s(3.25), fontWeight: '400', lineHeight: s(4.5), letterSpacing: 0.2, color: colors.textSecondary, marginTop: s(0.5) },
  percentage: { fontFamily: 'Inter-Bold', fontSize: s(4.5), fontWeight: '700', lineHeight: s(6), letterSpacing: -0.4, color: colors.success },
  separator: { height: s(3) },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: s(8) },
  emptyTitle: { fontFamily: 'Inter-SemiBold', fontSize: s(5), fontWeight: '600', lineHeight: s(6), letterSpacing: -0.4, color: colors.textPrimary, marginTop: s(3) },
  emptyText: { fontFamily: 'Inter-Regular', fontSize: s(4), fontWeight: '400', lineHeight: s(6), letterSpacing: 0.2, color: colors.textSecondary, textAlign: 'center', marginTop: s(2) },
  pressed: { opacity: 0.72 },
});
