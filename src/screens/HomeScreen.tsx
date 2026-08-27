import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { CompositeScreenProps } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MainTabParamList, RootStackParamList } from '../navigation';
import { quizCategories } from '../data/mockData';
import { storage } from '../storage';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

type Props = CompositeScreenProps<BottomTabScreenProps<MainTabParamList, 'Home'>, NativeStackScreenProps<RootStackParamList>>;

export default function HomeScreen({ navigation }: Props) {
  const [name, setName] = useState('Learner');
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => { storage.getItem('auth_token').then((value) => { if (value) setName((JSON.parse(value) as { name: string }).name); }).finally(() => setIsLoading(false)); }, []);
  if (isLoading) return <SafeAreaView style={styles.safe}><StatusBar style="dark" /><ActivityIndicator color={colors.primary} size="large" /></SafeAreaView>;
  return <SafeAreaView style={styles.safe}><StatusBar style="dark" /><FlatList data={quizCategories} keyExtractor={(item) => item.id} renderItem={({ item }) => <View style={styles.card}><Pressable onPress={() => navigation.navigate('Quiz', { categoryId: item.id })} android_ripple={{ color: 'rgba(0,0,0,0.08)', borderless: false }} style={StyleSheet.absoluteFillObject} /><View pointerEvents="none" style={styles.cardContent}><View style={[styles.icon, { backgroundColor: item.color }]}><Ionicons name={item.icon} size={s(6)} color={colors.textInverse} /></View><View style={styles.cardCopy}><Text style={styles.cardTitle}>{item.title}</Text><Text style={styles.cardDescription}>{item.description}</Text><Text style={styles.count}>5 questions</Text></View><Ionicons name="chevron-forward" size={s(5)} color={colors.textDisabled} /></View></View>} ListHeaderComponent={<View style={styles.header}><Text style={styles.greeting}>Hello, {name.split(' ')[0]}</Text><Text style={styles.heading}>Ready for a quick challenge?</Text><Text style={styles.subheading}>Pick a category and sharpen your knowledge.</Text><Text style={styles.sectionTitle}>Quiz categories</Text></View>} ItemSeparatorComponent={() => <View style={styles.separator} />} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false} removeClippedSubviews={Platform.OS === 'android'} initialNumToRender={10} maxToRenderPerBatch={10} windowSize={5} /></SafeAreaView>;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background, overflow: Platform.OS === 'web' ? 'hidden' : 'visible', maxHeight: Platform.OS === 'web' ? ('100vh' as any) : undefined, justifyContent: 'center' }, content: { padding: s(4), paddingBottom: s(8) }, header: { paddingTop: s(4), paddingBottom: s(6) }, greeting: { fontFamily: 'Inter-SemiBold', fontSize: s(4), fontWeight: '600', lineHeight: s(5), letterSpacing: 0.2, color: colors.primary }, heading: { fontFamily: 'Inter-Bold', fontSize: s(7), fontWeight: '700', lineHeight: s(8), letterSpacing: -0.5, color: colors.textPrimary, marginTop: s(2) }, subheading: { fontFamily: 'Inter-Regular', fontSize: s(4), fontWeight: '400', lineHeight: s(6), letterSpacing: 0.2, color: colors.textSecondary, marginTop: s(2) }, sectionTitle: { fontFamily: 'Inter-SemiBold', fontSize: s(4.5), fontWeight: '600', lineHeight: s(6), letterSpacing: -0.4, color: colors.textPrimary, marginTop: s(6) }, card: { minHeight: s(25), borderRadius: s(3), backgroundColor: colors.card, overflow: 'hidden', ...Platform.select({ ios: { shadowColor: colors.shadowColor, shadowOffset: { width: 0, height: s(0.5) }, shadowOpacity: 0.1, shadowRadius: s(1.5) }, android: { elevation: s(1) }, default: {} }) }, cardContent: { flex: 1, minHeight: s(25), flexDirection: 'row', alignItems: 'center', padding: s(3), gap: s(3) }, icon: { width: s(12), height: s(12), borderRadius: s(3), justifyContent: 'center', alignItems: 'center' }, cardCopy: { flex: 1 }, cardTitle: { fontFamily: 'Inter-SemiBold', fontSize: s(4.5), fontWeight: '600', lineHeight: s(6), letterSpacing: -0.4, color: colors.textPrimary }, cardDescription: { fontFamily: 'Inter-Regular', fontSize: s(3.5), fontWeight: '400', lineHeight: s(5), letterSpacing: 0.2, color: colors.textSecondary, marginTop: s(1) }, count: { fontFamily: 'Inter-SemiBold', fontSize: s(3), fontWeight: '600', lineHeight: s(4), letterSpacing: 0.2, color: colors.primary, marginTop: s(2) }, separator: { height: s(3) },
});
