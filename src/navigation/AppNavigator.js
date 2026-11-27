
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Login from '../pages/login';
import Cadastro from '../pages/cadastro';
import Home from '../pages/home';
import Configuracoes from '../pages/config';
import Chatbot from '../pages/chatbot';
import Hospitais from '../pages/hospitais';
import Medicamentos from '../pages/medicamentos';
import Solicitacoes from '../pages/solicitacoes';
import MinhasSolicitacoes from '../pages/minhasSolicitacoes';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Cadastro" component={Cadastro} />
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="Configuracoes" component={Configuracoes} />
      <Stack.Screen name="Chatbot" component={Chatbot} />
      <Stack.Screen name="Hospitais" component={Hospitais} />
      <Stack.Screen name="Medicamentos" component={Medicamentos} />
      <Stack.Screen name="Solicitacoes" component={Solicitacoes} />
      <Stack.Screen name="MinhasSolicitacoes" component={MinhasSolicitacoes} />
    </Stack.Navigator>
  );
}
