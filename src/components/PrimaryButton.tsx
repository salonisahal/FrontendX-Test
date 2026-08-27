import React from 'react';
import { Platform, Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
}

export function PrimaryButton({ label, onPress, disabled = false, variant = 'primary' }: PrimaryButtonProps) {
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      android_ripple={{ color: 'rgba(0,0,0,0.12)', borderless: false }}
      style={({ pressed }) => [styles.button, variant === 'secondary' && styles.secondaryButton, disabled && styles.disabled, pressed && Platform.OS === 'ios' && !disabled && styles.pressed]}
    >
      <Text style={[styles.label, variant === 'secondary' && styles.secondaryLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { height: s(12), borderRadius: s(2), alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary },
  secondaryButton: { backgroundColor: colors.primaryLight },
  label: { fontFamily: 'Inter-SemiBold', fontSize: s(4), fontWeight: '600', lineHeight: s(5), letterSpacing: 0.2, color: colors.textInverse },
  secondaryLabel: { color: colors.primaryDark },
  disabled: { opacity: 0.45 },
  pressed: { opacity: 0.78 },
});
