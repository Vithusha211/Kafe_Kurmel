import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Image, StyleSheet, View } from 'react-native';

type FlashScreenProps = {
  onFinished: () => void;
};

export default function FlashScreen({ onFinished }: FlashScreenProps) {
  useEffect(() => {
    const timer = setTimeout(onFinished, 30000);

    return () => clearTimeout(timer);
  }, [onFinished]);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.logoTile}>
        <Image
          source={require('../../assets/image/logo/kaffee-logo.png')}
          style={styles.logo}
          resizeMode="contain"
          accessibilityLabel="Kaffee Krummel"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#005A32',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoTile: {
    width: 98,
    height: 98,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 82,
    height: 82,
  },
});
