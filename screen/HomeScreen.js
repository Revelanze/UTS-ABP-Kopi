import React from 'react';
import { Text, ScrollView, StyleSheet } from 'react-native';
import colors from '../constants/colors';
import { coffees } from '../data/kopi';
import CoffeeCard from '../components/CoffeeCard';

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Kopi Nusantara</Text>

      {coffees.map((item) => (
        <CoffeeCard
          key={item.id}
          coffee={item}
          onPress={() => navigation.navigate('Detail', { coffeeId: item.id })}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', color: colors.primary, marginBottom: 12 },
});