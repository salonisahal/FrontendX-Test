import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';
import { login } from '../data/store';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { validateEmail, validatePassword } from '../validation';
import { PrimaryButton } from '../components/PrimaryButton';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState('alex@quiznova.app');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const isValid = !(validateEmail(email) || validatePassword(password));

  const handleLogin = async () => {
    setSubmitted(true);
    if (!isValid) return;
    const session = await login(email, password);
    if (!session) {
      setError('Invalid email or password.');
      return;
    }
    navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView style={styles.keyboard} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : s(5)}>
        <View style={styles.content}>
          <View style={styles.brandMark}><Ionicons name="sparkles" size={s(8)} color={colors.textInverse} /></View>
          <Text style={styles.brand}>QuizNova</Text>
          <Text style={styles.title}>Welcome back</Text>
          <Text style={styles.subtitle}>Sign in to continue your learning streak.</Text>
          <View style={styles.form}>
            <Text style={styles.label}>Email</Text>
            <TextInput value={email} onChangeText={setEmail} placeholder="you@example.com" placeholderTextColor={colors.textDisabled} autoCapitalize="none" autoCorrect={false} keyboardType="email-address" returnKeyType="next" underlineColorAndroid="transparent" selectionColor={colors.primary} style={styles.input} />
            {submitted && validateEmail(email) ? <Text style={styles.fieldError}>{validateEmail(email)}</Text> : null}
            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordWrap}>
              <TextInput value={password} onChangeText={setPassword} placeholder="Your password" placeholderTextColor={colors.textDisabled} autoCapitalize="none" autoCorrect={false} secureTextEntry={!showPassword} returnKeyType="done" underlineColorAndroid="transparent" selectionColor={colors.primary} style={styles.passwordInput} />
              <Pressable onPress={() => setShowPassword((value) => !value)} android_ripple={{ color: 'rgba(0,0,0,0.08)', borderless: true }} style={({ pressed }) => [styles.eye, pressed && Platform.OS === 'ios' && styles.pressed]} hitSlop={s(2)}>
                <Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={s(5)} color={colors.textSecondary} />
              </Pressable>
            </View>
            {submitted && validatePassword(password) ? <Text style={styles.fieldError}>{validatePassword(password)}</Text> : <Text style={styles.helper}>At least 6 characters.</Text>}
            <Pressable onPress={() => setError('Password recovery is unavailable in this demo.')} android_ripple={{ color: 'rgba(0,0,0,0.08)', borderless: true }} style={({ pressed }) => [styles.forgot, pressed && Platform.OS === 'ios' && styles.pressed]}>
              <Text style={styles.forgotText}>Forgot password?</Text>
            </Pressable>
            {error ? <Text style={styles.formError}>{error}</Text> : null}
            <PrimaryButton label="Log in" onPress={handleLogin} disabled={!isValid} />
          </View>
          <Text style={styles.demo}>Demo: alex@quiznova.app · password123</Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background, overflow: Platform.OS === 'web' ? 'hidden' : 'visible', maxHeight: Platform.OS === 'web' ? ('100vh' as any) : undefined },
  keyboard: { flex: 1 },
  content: { flex: 1, justifyContent: 'center', paddingHorizontal: s(5) },
  brandMark: { width: s(16), height: s(16), borderRadius: s(8), backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', marginBottom: s(3) },
  brand: { fontFamily: 'Inter-Bold', fontSize: s(6), fontWeight: '700', lineHeight: s(7), letterSpacing: -0.5, color: colors.primaryDark, marginBottom: s(8) },
  title: { fontFamily: 'Inter-Bold', fontSize: s(8), fontWeight: '700', lineHeight: s(10), letterSpacing: -0.5, color: colors.textPrimary },
  subtitle: { fontFamily: 'Inter-Regular', fontSize: s(4), fontWeight: '400', lineHeight: s(6), letterSpacing: 0.2, color: colors.textSecondary, marginTop: s(2) },
  form: { marginTop: s(8), gap: s(2) },
  label: { fontFamily: 'Inter-SemiBold', fontSize: s(3.5), fontWeight: '600', lineHeight: s(5), letterSpacing: 0.2, color: colors.textPrimary, marginTop: s(2) },
  input: { height: s(12), borderWidth: s(0.25), borderColor: colors.border, borderRadius: s(2), backgroundColor: colors.surface, paddingHorizontal: s(3), fontFamily: 'Inter-Regular', fontSize: s(4), fontWeight: '400', lineHeight: s(6), letterSpacing: 0.2, color: colors.textPrimary },
  passwordWrap: { height: s(12), flexDirection: 'row', alignItems: 'center', borderWidth: s(0.25), borderColor: colors.border, borderRadius: s(2), backgroundColor: colors.surface },
  passwordInput: { flex: 1, height: s(12), paddingHorizontal: s(3), fontFamily: 'Inter-Regular', fontSize: s(4), fontWeight: '400', lineHeight: s(6), letterSpacing: 0.2, color: colors.textPrimary },
  eye: { width: s(12), height: s(12), alignItems: 'center', justifyContent: 'center' },
  helper: { fontFamily: 'Inter-Regular', fontSize: s(3), fontWeight: '400', lineHeight: s(4), letterSpacing: 0.2, color: colors.textSecondary },
  fieldError: { fontFamily: 'Inter-Regular', fontSize: s(3), fontWeight: '400', lineHeight: s(4), letterSpacing: 0.2, color: colors.error },
  forgot: { alignSelf: 'flex-end', height: s(8), justifyContent: 'center', marginBottom: s(2) },
  forgotText: { fontFamily: 'Inter-SemiBold', fontSize: s(3.5), fontWeight: '600', lineHeight: s(5), letterSpacing: 0.2, color: colors.primary },
  formError: { fontFamily: 'Inter-Regular', fontSize: s(3.5), fontWeight: '400', lineHeight: s(5), letterSpacing: 0.2, color: colors.error, textAlign: 'center' },
  demo: { fontFamily: 'Inter-Regular', fontSize: s(3), fontWeight: '400', lineHeight: s(4), letterSpacing: 0.2, color: colors.textSecondary, textAlign: 'center', marginTop: s(6) },
  pressed: { opacity: 0.7 },
});