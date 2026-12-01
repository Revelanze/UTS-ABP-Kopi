import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../constants/colors';
import { coffees } from '../data/kopi';
import { useFavorites } from '../context/FavoritesContext';

// Screen 6 (Stack): detail satu kopi
export default function DetailScreen({ route }) {
  // Ambil id yang dikirim dari halaman sebelumnya
  const { coffeeId } = route.params;
  const coffee = coffees.find((item) => item.id === coffeeId);

  const { isFavorite, toggleFavorite } = useFavorites();
  const favorit = isFavorite(coffeeId);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.emoji}>{coffee.emoji}</Text>
      </View>

      <View style={styles.titleRow}>
        <View style={styles.titleBox}>
          <Text style={styles.name}>{coffee.name}</Text>
          <Text style={styles.origin}>{coffee.origin}</Text>
        </View>
        <TouchableOpacity onPress={() => toggleFavorite(coffeeId)}>
          <Ionicons
            name={favorit ? 'heart' : 'heart-outline'}
            size={30}
            color={colors.primary}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.tags}>
        <Text style={styles.tag}>⭐ {coffee.rating}</Text>
        <Text style={styles.tag}>{coffee.category}</Text>
        <Text style={styles.tag}>Sangrai {coffee.roast}</Text>
      </View>

      <Text style={styles.sectionTitle}>Deskripsi</Text>
      <Text style={styles.paragraph}>{coffee.description}</Text>

      <Text style={styles.sectionTitle}>Profil rasa</Text>
      <Text style={styles.paragraph}>{coffee.taste}</Text>

      <Text style={styles.sectionTitle}>Cara menyeduh</Text>
      {coffee.brew.map((step, index) => (
        <Text key={index} style={styles.paragraph}>
          {index + 1}. {step}
        </Text>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 16,
  },
  hero: {
    height: 180,
    borderRadius: 20,
    backgroundColor: colors.card,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 80,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },
  titleBox: {
    flex: 1,
  },
  name: {
    fontSize: 26,
    fontWeight: 'bold',
    color: colors.primary,
  },
  origin: {
    fontSize: 15,
    color: colors.secondary,
    marginTop: 2,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
  },
  tag: {
    backgroundColor: colors.accent,
    color: colors.text,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 14,
    marginRight: 8,
    marginBottom: 8,
    overflow: 'hidden',
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: 16,
    marginBottom: 6,
  },
  paragraph: {
    fontSize: 15,
    color: colors.text,
    lineHeight: 24,
  },
});
