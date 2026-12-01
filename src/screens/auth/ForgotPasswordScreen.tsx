import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, StatusBar, Pressable } from 'react-native';
import AuthHeader from './AuthHeader';
import { styles, GREEN } from './AuthStyles';

export default function ForgotPasswordScreen({ navigation }: any) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [email] = useState('example@gmail.com');
  const update = (value: string, index: number) => setOtp(old => old.map((v, i) => i === index ? value.slice(-1) : v));
  return <View style={styles.page}><StatusBar barStyle="light-content" />
    <AuthHeader title="Forgot password" onBack={() => navigation.goBack()} />
    <ScrollView contentContainerStyle={[styles.form, { flexGrow: 1 }]} keyboardShouldPersistTaps="handled">
      <Text style={styles.otpIntro}>Enter your OTP number</Text>
      <Text style={styles.otpDesc}>We've sent the OTP number via mail to</Text>
      <Text style={{ color: '#101010', fontSize: 14 }}>e************n@gmail.com</Text>
      <View style={styles.otpRow}>{otp.map((v, i) => <TextInput key={i} value={v} onChangeText={t => update(t, i)} keyboardType="number-pad" maxLength={1} style={styles.otpBox} placeholder="-" placeholderTextColor="#A0AAB0" />)}</View>
      <Text style={styles.smallText}>Code expires in: <Text style={{ color: '#111111' }}>02:59</Text></Text>
      <Text style={[styles.smallText, { marginTop: 10 }]}>Didn't receive the code? <Text style={{ color: GREEN }}>Resend</Text></Text>
      <View style={{ flex: 1, minHeight: 180 }} />
      <Pressable style={styles.button} onPress={() => navigation.navigate('CreateNewPassword')}><Text style={styles.buttonText}>Verify</Text></Pressable>
    </ScrollView>
  </View>;
}
