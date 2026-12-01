import React from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import { styles } from './AuthStyles';

export default function AuthHeader({ title, onBack }: { title: string; onBack?: () => void }) {
  return <View style={styles.header}>
    <Pressable onPress={onBack} style={styles.back} accessibilityRole="button" accessibilityLabel="Go back">
      <Image source={require('../../assets/image/icons/back.png')} style={styles.backIcon} />
    </Pressable>
    <Text style={styles.headerTitle}>{title}</Text>
  </View>;
}
