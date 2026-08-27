import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

interface HeaderBarProps {
  title: string;
  canGoBack?: boolean;
}

export function HeaderBar({ title, canGoBack = false }: HeaderBarProps) {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      {canGoBack ? (
        <Pressable
          onPress={() => navigation.goBack()}
          android_ripple={{ color: 'rgba(0,0,0,0.08)', borderless: true }}
          style={({ pressed }) => [styles.backButton, pressed && Platform.OS === 'ios' && styles.pressed]}
          hitSlop={s(2)}
        >
          <Ionicons name="chevron-back" size={s(6)} color={colors.textPrimary} />
        </Pressable>
      ) : <View style={styles.backSpace} />}
      <Text style={styles.title}>{title}</Text>
      <View style={styles.backSpace} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { height: s(14), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: colors.surface, paddingHorizontal: s(2) },
  backButton: { width: s(10), height: s(10), alignItems: 'center', justifyContent: 'center', borderRadius: s(5) },
  backSpace: { width: s(10), height: s(10) },
  title: { fontFamily: 'Inter-SemiBold', fontSize: s(5), fontWeight: '600', lineHeight: s(6), letterSpacing: -0.4, color: colors.textPrimary },
  pressed: { opacity: 0.7 },
});
