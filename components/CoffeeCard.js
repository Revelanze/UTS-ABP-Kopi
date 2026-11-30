import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import colors from '../constants/colors';

// Kartu untuk satu kopi. Data dan aksi ketuk diterima lewat props.
export default function CoffeeCard({ coffee, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.emojiBox}>
        <Text style={styles.emoji}>{coffee.emoji}</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.name}>{coffee.name}</Text>
        <Text style={styles.origin}>{coffee.origin}</Text>
        <Text style={styles.rating}>Rating {coffee.rating}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
  },
  emojiBox: {
    width: 64,
    height: 64,
    borderRadius: 14,
    backgroundColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: { fontSize: 32 },
  info: { flex: 1, marginLeft: 12 },
  name: { fontSize: 17, fontWeight: 'bold', color: colors.text },
  origin: { fontSize: 13, color: colors.primary, marginTop: 2 },
  rating: { fontSize: 13, color: colors.secondary, marginTop: 4, fontWeight: '600' },
});