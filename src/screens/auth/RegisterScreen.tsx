import React, { useState } from 'react';
import { View, Text, Image, ScrollView, StatusBar, Pressable } from 'react-native';
import AuthHeader from './AuthHeader';
import AuthField from './AuthField';
import { styles, GREEN } from './AuthStyles';

export default function RegisterScreen({ navigation }: any) {
  const [name, setName] = useState(''); const [email, setEmail] = useState('');
  const [phone, setPhone] = useState(''); const [password, setPassword] = useState(''); const [confirm, setConfirm] = useState('');
  return <View style={styles.page}><StatusBar barStyle="light-content" />
    <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
      <AuthHeader title="Sign up" onBack={() => navigation.goBack()} />
      <Image source={require('../../assets/image/logo/kaffee-logo.png')} style={[styles.logo, { marginBottom: 10 }]} />
      <View style={styles.form}>
        <AuthField label="Fullname" placeholder="eg; John Doe" value={name} onChangeText={setName} />
        <AuthField label="Email" placeholder="example@gmail.com" value={email} onChangeText={setEmail} keyboardType="email-address" />
        <View style={styles.fieldGroup}><Text style={styles.label}>Phone number</Text><View style={styles.phoneRow}><View style={styles.flag}><Text>🇩🇪</Text></View><View style={[styles.inputRow, { flex: 1 }]}><TextInputShim value={phone} onChangeText={setPhone} /></View></View></View>
        <AuthField label="Password" value={password} onChangeText={setPassword} password />
        <AuthField label="Confirm" value={confirm} onChangeText={setConfirm} password />
        <Pressable style={styles.button} onPress={() => navigation.navigate('EmailVerification')}><Text style={styles.buttonText}>Next</Text></Pressable>
        <View style={[styles.footer, { marginTop: 30 }]}><Text style={styles.footerMuted}>Already have an account? </Text><Pressable onPress={() => navigation.navigate('Login')}><Text style={styles.link}>Sign in</Text></Pressable></View>
      </View>
    </ScrollView>
  </View>;
}
function TextInputShim({ value, onChangeText }: { value: string; onChangeText: (v: string) => void }) {
  const { TextInput } = require('react-native');
  return <TextInput style={styles.inputWithIcon} value={value} onChangeText={onChangeText} placeholder="1234 5678 9012" placeholderTextColor="#82929A" keyboardType="phone-pad" />;
}
