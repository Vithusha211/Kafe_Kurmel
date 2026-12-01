import React, { useState } from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
import { styles } from './AuthStyles';

type Props = { label: string; placeholder?: string; value: string; onChangeText: (v: string) => void; password?: boolean; keyboardType?: any };
export default function AuthField({ label, placeholder, value, onChangeText, password, keyboardType }: Props) {
  const [visible, setVisible] = useState(false);
  return <View style={styles.fieldGroup}>
    <Text style={styles.label}>{label}</Text>
    {password ? <View style={styles.inputRow}>
      <TextInput style={styles.inputWithIcon} value={value} onChangeText={onChangeText} placeholder={placeholder || '********'} placeholderTextColor="#82929A" secureTextEntry={!visible} />
      <Pressable style={styles.eyeButton} onPress={() => setVisible(!visible)}><Text style={styles.eyeText}>{visible ? '◉' : '◎'}</Text></Pressable>
    </View> : <TextInput style={styles.input} value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor="#82929A" keyboardType={keyboardType || 'default'} autoCapitalize="none" />}
  </View>;
}
