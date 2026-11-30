import React from 'react';
import { Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import colors from '../constants/colors';
import { coffees } from '../data/kopi';

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Kopi Nusantara</Text>

      {/* map = ulangi untuk setiap kopi di dalam data */}
      {coffees.map((item) => (
        <TouchableOpacity
          key={item.id}
          onPress={() => navigation.navigate('Detail', { coffeeId: item.id })}
        >
          <Text style={styles.item}>
            {item.emoji} {item.name}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', color: colors.primary, marginBottom: 12 },
  item: { fontSize: 18, color: colors.text, marginBottom: 14 },
});