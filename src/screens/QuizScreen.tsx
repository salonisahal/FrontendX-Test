import React, { useMemo, useState } from 'react';
import { Alert, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';
import { quizCategories, quizQuestions } from '../data/mockData';
import { createResult } from '../data/store';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { HeaderBar } from '../components/HeaderBar';
import { PrimaryButton } from '../components/PrimaryButton';

type Props = NativeStackScreenProps<RootStackParamList, 'Quiz'>;

export default function QuizScreen({ route, navigation }: Props) {
  const questions = useMemo(() => quizQuestions.filter((question) => question.categoryId === route.params.categoryId).slice(0, 5), [route.params.categoryId]);
  const category = quizCategories.find((item) => item.id === route.params.categoryId);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showError, setShowError] = useState(false);
  const question = questions[currentIndex];
  const selected = answers[currentIndex];
  const handleContinue = async () => {
    if (selected === undefined) { setShowError(true); return; }
    if (currentIndex < questions.length - 1) { setCurrentIndex((value) => value + 1); setShowError(false); return; }
    const score = answers.reduce((total, answer, index) => total + (answer === questions[index].correctOptionIndex ? 1 : 0), 0);
    const result = await createResult({ categoryId: route.params.categoryId, categoryTitle: category?.title ?? 'Quiz', score, totalQuestions: questions.length });
    navigation.replace('Results', { resultId: result.id, categoryId: route.params.categoryId, score, totalQuestions: questions.length });
  };
  return <SafeAreaView style={styles.safe}><StatusBar style="dark" /><HeaderBar title={category?.title ?? 'Quiz'} canGoBack /><View style={styles.content}><View style={styles.progressRow}><Text style={styles.progressText}>Question {currentIndex + 1} of {questions.length}</Text><Text style={styles.progressText}>{Math.round(((currentIndex + 1) / questions.length) * 100)}%</Text></View><View style={styles.track}><View style={[styles.fill, { width: `${((currentIndex + 1) / questions.length) * 100}%` }]} /></View><Text style={styles.question}>{question.prompt}</Text><View style={styles.options}>{question.options.map((option, index) => <Pressable key={option} onPress={() => { const nextAnswers = [...answers]; nextAnswers[currentIndex] = index; setAnswers(nextAnswers); setShowError(false); }} android_ripple={{ color: 'rgba(0,0,0,0.08)', borderless: false }} style={({ pressed }) => [styles.option, selected === index && styles.selectedOption, pressed && Platform.OS === 'ios' && styles.pressed]}><View style={[styles.radio, selected === index && styles.selectedRadio]}>{selected === index ? <View style={styles.radioDot} /> : null}</View><Text style={[styles.optionText, selected === index && styles.selectedOptionText]}>{option}</Text></Pressable>)}</View><View style={styles.bottom}>{showError ? <Text style={styles.error}>Choose an answer before continuing.</Text> : <View style={styles.errorSpace} />}<PrimaryButton label={currentIndex === questions.length - 1 ? 'Finish quiz' : 'Next question'} onPress={handleContinue} /></View></View></SafeAreaView>;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background, overflow: Platform.OS === 'web' ? 'hidden' : 'visible', maxHeight: Platform.OS === 'web' ? ('100vh' as any) : undefined }, content: { flex: 1, padding: s(4) }, progressRow: { flexDirection: 'row', justifyContent: 'space-between' }, progressText: { fontFamily: 'Inter-SemiBold', fontSize: s(3.5), fontWeight: '600', lineHeight: s(5), letterSpacing: 0.2, color: colors.textSecondary }, track: { height: s(2), borderRadius: s(1), backgroundColor: colors.border, marginTop: s(2) }, fill: { height: s(2), borderRadius: s(1), backgroundColor: colors.primary }, question: { fontFamily: 'Inter-Bold', fontSize: s(6), fontWeight: '700', lineHeight: s(7), letterSpacing: -0.5, color: colors.textPrimary, marginTop: s(8) }, options: { gap: s(3), marginTop: s(8) }, option: { minHeight: s(15), borderWidth: s(0.25), borderColor: colors.border, borderRadius: s(3), flexDirection: 'row', alignItems: 'center', padding: s(3), gap: s(3), backgroundColor: colors.surface }, selectedOption: { borderColor: colors.primary, backgroundColor: colors.primaryLight }, radio: { width: s(6), height: s(6), borderRadius: s(3), borderWidth: s(0.5), borderColor: colors.textDisabled, alignItems: 'center', justifyContent: 'center' }, selectedRadio: { borderColor: colors.primary }, radioDot: { width: s(3), height: s(3), borderRadius: s(1.5), backgroundColor: colors.primary }, optionText: { flex: 1, fontFamily: 'Inter-Regular', fontSize: s(4), fontWeight: '400', lineHeight: s(6), letterSpacing: 0.2, color: colors.textPrimary }, selectedOptionText: { fontFamily: 'Inter-SemiBold', fontWeight: '600' }, bottom: { marginTop: 'auto' }, error: { fontFamily: 'Inter-Regular', fontSize: s(3.5), fontWeight: '400', lineHeight: s(5), letterSpacing: 0.2, color: colors.error, textAlign: 'center', marginBottom: s(2) }, errorSpace: { height: s(7) }, pressed: { opacity: 0.72 },
});
