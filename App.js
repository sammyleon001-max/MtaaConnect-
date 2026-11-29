import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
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
  border: '#D7E5DC',
};

export default function App() {
  const [role, setRole] = useState(null);
  const [registered, setRegistered] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    skill: '',
    location: '',
    business: '',
    opportunity: '',
  });

  const updateForm = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const submitRegistration = () => {
    if (!form.name || !form.email || !form.phone || !form.password) return;
    setRegistered(true);
  };

  if (role) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          <TouchableOpacity onPress={() => setRole(null)} accessibilityRole="button">
            <Text style={styles.back}>‹ Back</Text>
          </TouchableOpacity>
          <View style={styles.logoSmall}><Text style={styles.logoTextSmall}>M</Text></View>
          <Text style={styles.title}>{registered ? 'Welcome to MtaaConnect!' : 'Create your account'}</Text>
          <Text style={styles.subtitle}>
            {registered ? 'Your registration details have been saved for the next step.' : `Register as a ${role === 'employee' ? 'job seeker' : 'hiring employer'}.`}
          </Text>

          {!registered && (
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Basic information</Text>
              <Field label="Full name" value={form.name} onChangeText={(value) => updateForm('name', value)} placeholder="e.g. Sammy Leon" />
              <Field label="Email address" value={form.email} onChangeText={(value) => updateForm('email', value)} placeholder="you@example.com" keyboardType="email-address" />
              <Field label="Phone number" value={form.phone} onChangeText={(value) => updateForm('phone', value)} placeholder="07XX XXX XXX" keyboardType="phone-pad" />
              <Field label="Password" value={form.password} onChangeText={(value) => updateForm('password', value)} placeholder="At least 8 characters" secureTextEntry />

              <Text style={styles.sectionTitle}>Profile information</Text>
              {role === 'employee' ? (
                <>
                  <Field label="Main skill or profession" value={form.skill} onChangeText={(value) => updateForm('skill', value)} placeholder="e.g. Mason, driver, designer" />
                  <Field label="Location or county" value={form.location} onChangeText={(value) => updateForm('location', value)} placeholder="e.g. Nairobi" />
                </>
              ) : (
                <>
                  <Field label="Business or organisation name" value={form.business} onChangeText={(value) => updateForm('business', value)} placeholder="Your business name" />
                  <Field label="Opportunity you usually offer" value={form.opportunity} onChangeText={(value) => updateForm('opportunity', value)} placeholder="e.g. Construction work" />
                </>
              )}
              <TouchableOpacity style={styles.primaryButton} onPress={submitRegistration} accessibilityRole="button">
                <Text style={styles.primaryButtonText}>Create account</Text>
              </TouchableOpacity>
              <Text style={styles.helper}>By continuing, you agree to use MtaaConnect responsibly.</Text>
            </View>
          )}
          {registered && <TouchableOpacity style={styles.primaryButton} onPress={() => setRegistered(false)}><Text style={styles.primaryButtonText}>Review registration</Text></TouchableOpacity>}
          <Text style={styles.footer}>Made for Kenya 🇰🇪</Text>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.hero}>
          <View style={styles.logoCircle}><Text style={styles.logoText}>M</Text></View>
          <Text style={styles.title}>MtaaConnect</Text>
          <Text style={styles.subtitle}>Connecting talent and opportunity across Kenya.</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.heading}>Welcome</Text>
          <Text style={styles.description}>Find trusted work, share your skills, and build meaningful local connections.</Text>
          <Text style={styles.prompt}>How will you use MtaaConnect?</Text>
          <TouchableOpacity style={styles.roleButton} onPress={() => setRole('employee')} accessibilityRole="button">
            <Text style={styles.roleTitle}>I’m looking for work</Text><Text style={styles.roleDescription}>Create a profile and discover opportunities.</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.roleButton} onPress={() => setRole('employer')} accessibilityRole="button">
            <Text style={styles.roleTitle}>I’m hiring</Text><Text style={styles.roleDescription}>Post an opportunity and find great talent.</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.footer}>Made for Kenya 🇰🇪</Text>
      </View>
    </SafeAreaView>
  );
}

function Field({ label, ...props }) {
  return <View style={styles.field}><Text style={styles.label}>{label}</Text><TextInput {...props} style={styles.input} placeholderTextColor="#94A3A8" autoCapitalize="none" /></View>;
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  container: { flex: 1, padding: 24, justifyContent: 'space-between' },
  scrollContent: { padding: 24, paddingBottom: 35 },
  hero: { alignItems: 'center', marginTop: 42 },
  logoCircle: { width: 76, height: 76, borderRadius: 38, backgroundColor: COLORS.green, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  logoSmall: { width: 48, height: 48, borderRadius: 24, backgroundColor: COLORS.green, alignItems: 'center', justifyContent: 'center', marginTop: 10 },
  logoText: { color: COLORS.gold, fontSize: 42, fontWeight: '800' },
  logoTextSmall: { color: COLORS.gold, fontSize: 27, fontWeight: '800' },
  title: { color: COLORS.ink, fontSize: 30, fontWeight: '800', marginTop: 14 },
  subtitle: { color: COLORS.muted, fontSize: 16, lineHeight: 24, textAlign: 'center', marginTop: 10 },
  back: { color: COLORS.green, fontSize: 17, fontWeight: '700' },
  card: { backgroundColor: COLORS.white, borderRadius: 22, padding: 22, marginTop: 26, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 3 },
  heading: { color: COLORS.ink, fontSize: 25, fontWeight: '800' },
  description: { color: COLORS.muted, fontSize: 15, lineHeight: 22, marginTop: 8 },
  prompt: { color: COLORS.ink, fontSize: 16, fontWeight: '700', marginTop: 24, marginBottom: 12 },
  roleButton: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, padding: 15, marginBottom: 12 },
  roleTitle: { color: COLORS.ink, fontSize: 16, fontWeight: '700' },
  roleDescription: { color: COLORS.muted, fontSize: 13, marginTop: 5 },
  sectionTitle: { color: COLORS.ink, fontSize: 18, fontWeight: '800', marginBottom: 14, marginTop: 4 },
  field: { marginBottom: 14 },
  label: { color: COLORS.ink, fontSize: 13, fontWeight: '700', marginBottom: 6 },
  input: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, paddingHorizontal: 13, paddingVertical: 12, color: COLORS.ink, fontSize: 15, backgroundColor: '#FCFEFD' },
  primaryButton: { backgroundColor: COLORS.green, borderRadius: 13, paddingVertical: 15, alignItems: 'center', marginTop: 8 },
  primaryButtonText: { color: COLORS.white, fontSize: 16, fontWeight: '800' },
  helper: { color: COLORS.muted, textAlign: 'center', fontSize: 12, lineHeight: 18, marginTop: 12 },
  footer: { color: COLORS.muted, textAlign: 'center', fontSize: 13, marginTop: 25 },
});
