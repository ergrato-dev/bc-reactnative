import React from 'react';
import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { useAuth } from '../stores/authStore';
import { LoginScreen } from '../screens/LoginScreen';
import { AppTabs } from './AppTabs';

export function RootNavigator(): React.JSX.Element {
  const autenticado = useAuth((s) => s.autenticado);
  return (
    <NavigationContainer theme={DarkTheme}>
      <StatusBar style="light" />
      {autenticado ? <AppTabs /> : <LoginScreen />}
    </NavigationContainer>
  );
}
