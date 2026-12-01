import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet } from 'react-native';
import colors from '../constants/colors';
import { coffees } from '../data/kopi';
import CoffeeCard from '../components/CoffeeCard';

export default function ExploreScreen({ navigation }) {
  // keyword = apa yang diketik pengguna
  const [keyword, setKeyword] = useState('');

  // tampilkan kopi yang nama atau asalnya mengandung keyword
  const results = coffees.filter(
    (item) =>
      item.name.toLowerCase().includes(keyword.toLowerCase()) ||
      item.origin.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Cari nama kopi atau asal..."
        placeholderTextColor={colors.muted}
        value={keyword}
        onChangeText={setKeyword}
      />

      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CoffeeCard
            coffee={item}
            onPress={() => navigation.navigate('Detail', { coffeeId: item.id })}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>Kopi tidak ditemukan. Coba kata kunci lain.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 16 },
  input: {
    backgroundColor: colors.card,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.text,
    marginBottom: 16,
  },
  empty: { textAlign: 'center', color: colors.primary, marginTop: 32 },
});