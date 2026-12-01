import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import colors from '../constants/colors';
import { coffees, categories } from '../data/kopi';
import CoffeeCard from '../components/CoffeeCard';
import CategoryChip from '../components/CategoryChip';

export default function HomeScreen({ navigation }) {
  // kategori yang sedang dipilih
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  // kalau "Semua" tampilkan semua, selain itu filter sesuai kategori
  const filteredCoffees =
    selectedCategory === 'Semua'
      ? coffees
      : coffees.filter((item) => item.category === selectedCategory);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.greeting}>Halo, pecinta kopi!</Text>
      <Text style={styles.heading}>Kopi apa yang ingin kamu kenali hari ini?</Text>

      {/* daftar kategori, bisa digeser ke samping */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chips}>
        {categories.map((item) => (
          <CategoryChip
            key={item}
            label={item}
            active={item === selectedCategory}
            onPress={() => setSelectedCategory(item)}
          />
        ))}
      </ScrollView>

      <View>
        {filteredCoffees.map((item) => (
          <CoffeeCard
            key={item.id}
            coffee={item}
            onPress={() => navigation.navigate('Detail', { coffeeId: item.id })}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16 },
  greeting: { fontSize: 14, color: colors.secondary },
  heading: { fontSize: 24, fontWeight: 'bold', color: colors.primary, marginTop: 4 },
  chips: { marginVertical: 16, flexGrow: 0 },
});