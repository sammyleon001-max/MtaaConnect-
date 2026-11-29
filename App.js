import React, { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const COLORS = {
  green: '#0B6E4F',
  gold: '#F2C14E',
  ink: '#173042',
  muted: '#60707D',
  background: '#F7FBF8',
  white: '#FFFFFF',
};

export default function App() {
  const [role, setRole] = useState(null);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.hero}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>M</Text>
          </View>
          <Text style={styles.title}>MtaaConnect</Text>
          <Text style={styles.subtitle}>
            Connecting talent and opportunity across Kenya.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.heading}>Welcome</Text>
          <Text style={styles.description}>
            Find trusted work, share your skills, and build meaningful local
            connections.
          </Text>

          <Text style={styles.prompt}>How will you use MtaaConnect?</Text>
          <TouchableOpacity
            style={[styles.roleButton, role === 'employee' && styles.selectedButton]}
            onPress={() => setRole('employee')}
            accessibilityRole="button"
          >
            <Text style={styles.roleTitle}>I’m looking for work</Text>
            <Text style={styles.roleDescription}>Create a profile and discover opportunities.</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.roleButton, role === 'employer' && styles.selectedButton]}
            onPress={() => setRole('employer')}
            accessibilityRole="button"
          >
            <Text style={styles.roleTitle}>I’m hiring</Text>
            <Text style={styles.roleDescription}>Post an opportunity and find great talent.</Text>
          </TouchableOpacity>

          {role && (
            <Text style={styles.selectionText}>
              Great choice! Registration will be available in the next step.
            </Text>
          )}
        </View>

        <Text style={styles.footer}>Made for Kenya 🇰🇪</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  container: { flex: 1, padding: 24, justifyContent: 'space-between' },
  hero: { alignItems: 'center', marginTop: 42 },
  logoCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: COLORS.green,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  logoText: { color: COLORS.gold, fontSize: 42, fontWeight: '800' },
  title: { color: COLORS.ink, fontSize: 34, fontWeight: '800' },
  subtitle: {
    color: COLORS.muted,
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
    marginTop: 10,
    maxWidth: 290,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 22,
    padding: 22,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  heading: { color: COLORS.ink, fontSize: 25, fontWeight: '800' },
  description: { color: COLORS.muted, fontSize: 15, lineHeight: 22, marginTop: 8 },
  prompt: { color: COLORS.ink, fontSize: 16, fontWeight: '700', marginTop: 24, marginBottom: 12 },
  roleButton: {
    borderWidth: 1,
    borderColor: '#D7E5DC',
    borderRadius: 14,
    padding: 15,
    marginBottom: 12,
  },
  selectedButton: { borderColor: COLORS.green, backgroundColor: '#ECF7F0' },
  roleTitle: { color: COLORS.ink, fontSize: 16, fontWeight: '700' },
  roleDescription: { color: COLORS.muted, fontSize: 13, marginTop: 5 },
  selectionText: { color: COLORS.green, fontSize: 13, fontWeight: '600', marginTop: 2 },
  footer: { color: COLORS.muted, textAlign: 'center', fontSize: 13, marginBottom: 12 },
});
