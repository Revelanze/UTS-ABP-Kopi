import React from 'react';
import { Text, ScrollView, StyleSheet } from 'react-native';
import colors from '../constants/colors';
import { coffees } from '../data/kopi';

export default function DetailScreen({ route }) {
  // ambil id yang dikirim dari Home
  const { coffeeId } = route.params;

  // cari kopi yang id-nya sama
  const coffee = coffees.find((item) => item.id === coffeeId);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.emoji}>{coffee.emoji}</Text>
      <Text style={styles.name}>{coffee.name}</Text>
      <Text style={styles.origin}>
        {coffee.origin} - Rating {coffee.rating}
      </Text>

      <Text style={styles.section}>Deskripsi</Text>
      <Text style={styles.text}>{coffee.description}</Text>

      <Text style={styles.section}>Profil rasa</Text>
      <Text style={styles.text}>{coffee.taste}</Text>

      <Text style={styles.section}>Cara menyeduh</Text>
      {coffee.brew.map((step, index) => (
        <Text key={index} style={styles.text}>
          {index + 1}. {step}
        </Text>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 16 },
  emoji: { fontSize: 72, textAlign: 'center' },
  name: { fontSize: 26, fontWeight: 'bold', color: colors.primary, marginTop: 8 },
  origin: { fontSize: 15, color: colors.secondary, marginTop: 2 },
  section: { fontSize: 18, fontWeight: 'bold', color: colors.primary, marginTop: 16, marginBottom: 6 },
  text: { fontSize: 15, color: colors.text, lineHeight: 24 },
});