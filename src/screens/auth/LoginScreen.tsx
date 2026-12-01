import React, { useState } from 'react';
import { View, Text, Image, ScrollView, StatusBar, Pressable } from 'react-native';
import AuthHeader from './AuthHeader';
import AuthField from './AuthField';
import { styles, GREEN } from './AuthStyles';

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  return <View style={styles.page}><StatusBar barStyle="light-content" />
    <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
      <AuthHeader title="Sign in" onBack={() => navigation.goBack()} />
      <Image source={require('../../assets/image/logo/kaffee-logo.png')} style={styles.logo} />
      <View style={styles.form}>
        <AuthField label="Email" placeholder="example@gmail.com" value={email} onChangeText={setEmail} keyboardType="email-address" />
        <AuthField label="Password" value={password} onChangeText={setPassword} password />
        <View style={styles.helperRow}>
          <Pressable onPress={() => setRemember(!remember)} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <View style={{ width: 15, height: 15, borderWidth: 1, borderColor: '#81919A', borderRadius: 2, backgroundColor: remember ? GREEN : '#FFFFFF', alignItems: 'center', justifyContent: 'center' }}>{remember ? <Text style={{ color: '#FFFFFF', fontSize: 11 }}>✓</Text> : null}</View>
            <Text style={styles.remember}>Remember me</Text>
          </Pressable>
          <Pressable onPress={() => navigation.navigate('ForgotPassword')}><Text style={styles.link}>Forgot password?</Text></Pressable>
        </View>
        <Pressable style={styles.button} onPress={() => {}}><Text style={styles.buttonText}>Sign in</Text></Pressable>
        <View style={styles.dividerRow}><View style={styles.divider} /><Text style={styles.dividerText}>Or continue with</Text><View style={styles.divider} /></View>
        <View style={styles.socialRow}>
          <Pressable style={styles.socialCircle}><Image source={require('../../assets/image/social/google.png')} style={styles.socialIcon} resizeMode="contain" /></Pressable>
          <Pressable style={styles.socialCircle}><Image source={require('../../assets/image/social/apple.png')} style={styles.socialIcon} resizeMode="contain" /></Pressable>
        </View>
        <View style={styles.footer}><Text style={styles.footerMuted}>Don't have an account? </Text><Pressable onPress={() => navigation.navigate('Register')}><Text style={styles.link}>Sign up</Text></Pressable></View>
      </View>
    </ScrollView>
  </View>;
}
