import React from 'react';
import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ListaScreen } from '../screens/ListaScreen';
import { DetalleScreen } from '../screens/DetalleScreen';
import { FavoritosScreen } from '../screens/FavoritosScreen';
import { CrearScreen } from '../screens/CrearScreen';
import { PanelScreen } from '../screens/PanelScreen';
import type { InicioStackParamList, TabsParamList } from './types';

const Tab = createBottomTabNavigator<TabsParamList>();
const Stack = createNativeStackNavigator<InicioStackParamList>();

const icono = (emoji: string) => () => <Text style={{ fontSize: 18 }}>{emoji}</Text>;

function InicioStack(): React.JSX.Element {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Lista" component={ListaScreen} options={{ title: '__Coleccion__' }} />
      <Stack.Screen name="Detalle" component={DetalleScreen} options={{ title: 'Detalle' }} />
    </Stack.Navigator>
  );
}

export function AppTabs(): React.JSX.Element {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name="Inicio"
        component={InicioStack}
        options={{ headerShown: false, title: '__Coleccion__', tabBarIcon: icono('📋') }}
      />
      <Tab.Screen name="Favoritos" component={FavoritosScreen} options={{ tabBarIcon: icono('⭐') }} />
      <Tab.Screen name="Crear" component={CrearScreen} options={{ title: 'Nuevo', tabBarIcon: icono('➕') }} />
//@@m3:v2
//@@m3:otras
      <Tab.Screen name="Panel" component={PanelScreen} options={{ title: 'Panel del jugador', tabBarIcon: icono('🎮') }} />
//@@m3:fin
    </Tab.Navigator>
  );
}
