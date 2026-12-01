import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../constants/colors';
import { useFavorites } from '../context/FavoritesContext';

export default function CoffeeCard({ coffee, onPress }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorit = isFavorite(coffee.id);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.emojiBox}>
        <Text style={styles.emoji}>{coffee.emoji}</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.name}>{coffee.name}</Text>
        <Text style={styles.origin}>{coffee.origin}</Text>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={14} color={colors.secondary} />
          <Text style={styles.rating}>{coffee.rating}</Text>
        </View>
      </View>

      {/* tombol hati: hati penuh kalau favorit, hati kosong kalau belum */}
      <TouchableOpacity onPress={() => toggleFavorite(coffee.id)}>
        <Ionicons
          name={favorit ? 'heart' : 'heart-outline'}
          size={24}
          color={colors.primary}
        />
      </TouchableOpacity>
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
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  rating: { marginLeft: 4, fontSize: 13, color: colors.secondary, fontWeight: '600' },
});