import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../constants/colors';

export default function OnboardingScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.center}>
        <Text style={styles.emoji}>☕</Text>
        <Text style={styles.title}>Kopi Nusantara</Text>
        <Text style={styles.subtitle}>
          Kenali jenis kopi, asal biji, dan cara menyeduhnya dalam satu aplikasi.
        </Text>
      </View>

      {/* replace = halaman ini diganti, jadi tidak bisa kembali ke Onboarding */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.replace('MainTabs')}
      >
        <Text style={styles.buttonText}>Mulai Jelajah</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 24 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emoji: { fontSize: 96 },
  title: { fontSize: 32, fontWeight: 'bold', color: colors.primary, marginTop: 16 },
  subtitle: { fontSize: 16, color: colors.text, textAlign: 'center', marginTop: 12, lineHeight: 24 },
  button: { backgroundColor: colors.primary, paddingVertical: 16, borderRadius: 14, alignItems: 'center' },
  buttonText: { color: colors.white, fontSize: 17, fontWeight: 'bold' },
});