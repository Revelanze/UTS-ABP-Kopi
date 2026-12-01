import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../constants/colors';
import { useFavorites } from '../context/FavoritesContext';
import { coffees } from '../data/kopi';

export default function ProfileScreen() {
  const { favoriteIds } = useFavorites();

  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarEmoji}>👤</Text>
      </View>

      {/* TODO: ganti dengan nama dan NIM kamu */}
      <Text style={styles.name}>Sang Putu Adistya Deva Yastra</Text>
      <Text style={styles.nim}>NIM 240040020 - ITB STIKOM Bali</Text>

      <View style={styles.infoBox}>
        <Text style={styles.infoLabel}>Jumlah kopi di katalog</Text>
        <Text style={styles.infoValue}>{coffees.length}</Text>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoLabel}>Kopi favorit</Text>
        <Text style={styles.infoValue}>{favoriteIds.length}</Text>
      </View>

      <Text style={styles.about}>
        Segelas Kopi Membuat Harimu Lebih Berwarna
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, alignItems: 'center', padding: 24 },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  avatarEmoji: { fontSize: 48 },
  name: { fontSize: 22, fontWeight: 'bold', color: colors.primary, marginTop: 12 },
  nim: { fontSize: 14, color: colors.secondary, marginBottom: 24 },
  infoBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  infoLabel: { fontSize: 15, color: colors.text },
  infoValue: { fontSize: 15, fontWeight: 'bold', color: colors.primary },
  about: { textAlign: 'center', color: colors.text, marginTop: 16, lineHeight: 22 },
});