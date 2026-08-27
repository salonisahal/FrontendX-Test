export function validateEmail(value: string): string {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? '' : 'Enter a valid email address.';
}

export function validatePassword(value: string): string {
  return value.length >= 6 ? '' : 'At least 6 characters.';
}
