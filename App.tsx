import React, { useCallback, useState } from 'react';
import LoginScreen from './src/screens/auth/LoginScreen';
import FlashScreen from './src/screens/auth/FlashScreen';

export default function App() {
  const [showFlashScreen, setShowFlashScreen] = useState(true);
  const finishFlashScreen = useCallback(() => setShowFlashScreen(false), []);

  if (showFlashScreen) {
    return <FlashScreen onFinished={finishFlashScreen} />;
  }

  return <LoginScreen navigation={{ goBack: () => {}, navigate: () => {} }} />;
}
