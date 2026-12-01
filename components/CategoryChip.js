import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import colors from '../constants/colors';

export default function CategoryChip({ label, active, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.chip, active && styles.chipActive]}
      onPress={onPress}
    >
      <Text style={[styles.text, active && styles.textActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: colors.accent,
    marginRight: 8,
  },
  chipActive: { backgroundColor: colors.primary },
  text: { color: colors.text, fontWeight: '600' },
  textActive: { color: colors.white },
});