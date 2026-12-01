import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import colors from '../constants/colors';
import { coffees } from '../data/kopi';
import { useFavorites } from '../context/FavoritesContext';
import CoffeeCard from '../components/CoffeeCard';

export default function FavoritesScreen({ navigation }) {
  const { favoriteIds } = useFavorites();

  // ambil hanya kopi yang id-nya ada di daftar favorit
  const favoriteCoffees = coffees.filter((item) => favoriteIds.includes(item.id));

  return (
    <View style={styles.container}>
      <FlatList
        data={favoriteCoffees}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CoffeeCard
            coffee={item}
            onPress={() => navigation.navigate('Detail', { coffeeId: item.id })}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Belum ada favorit. Ketuk ikon hati pada kopi untuk menyimpannya.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 16 },
  empty: { textAlign: 'center', color: colors.primary, marginTop: 32, lineHeight: 22 },
});