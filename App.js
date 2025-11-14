import React, { useState } from 'react';
import { View } from 'react-native';
import Login from './src/Login/Login';
import Signup from './src/SIgnup/SIgnup';

export default function App() {
  const [screen, setScreen] = useState('login');  // 'login' or 'signup'

  return (
    <View style={{ flex: 1 }}>
      {screen === 'login' && <Login goToSignup={() => setScreen('signup')} />}
      {screen === 'signup' && <Signup goToLogin={() => setScreen('login')} />}
    </View>
  );
}
