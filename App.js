
import React from 'react';

import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import AppNavigator from './src/navigation/AppNavigator';
import { SolicitacoesProvider } from './src/componentes/SolicitacoesContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <SolicitacoesProvider>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </SolicitacoesProvider>
    </SafeAreaProvider>
  );
}
