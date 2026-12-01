import React, { useState } from 'react';
import { View, Text, ScrollView, StatusBar, Pressable } from 'react-native';
import AuthHeader from './AuthHeader';
import AuthField from './AuthField';
import { styles, GREEN } from './AuthStyles';

export default function CreateNewPasswordScreen({ navigation }: any) {
  const [password, setPassword] = useState(''); const [confirm, setConfirm] = useState('');
  return <View style={styles.page}><StatusBar barStyle="light-content" />
    <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
      <AuthHeader title="Create new password" onBack={() => navigation.goBack()} />
      <View style={[styles.form, { paddingTop: 20 }]}>
        <Text style={[styles.otpDesc, { marginBottom: 22 }]}>Your new password must be different from previously used passwords</Text>
        <AuthField label="Enter new password" value={password} onChangeText={setPassword} password />
        <AuthField label="Confirm new password" value={confirm} onChangeText={setConfirm} password />
        <View style={{ flex: 1, minHeight: 270 }} />
        <Pressable style={styles.button} onPress={() => navigation.navigate('Login')}><Text style={styles.buttonText}>Reset password</Text></Pressable>
      </View>
    </ScrollView>
  </View>;
}
