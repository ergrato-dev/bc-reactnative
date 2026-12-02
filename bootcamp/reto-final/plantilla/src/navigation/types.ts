import type { NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

export type InicioStackParamList = {
  Lista: undefined;
//@@m3:v0
  Detalle: undefined;
//@@m3:otras
  Detalle: { id: number };
//@@m3:fin
};

export type TabsParamList = {
  Inicio: NavigatorScreenParams<InicioStackParamList>;
  Favoritos: undefined;
  Crear: undefined;
  Panel: undefined;
};

export type ListaScreenProps = NativeStackScreenProps<InicioStackParamList, 'Lista'>;
export type DetalleScreenProps = NativeStackScreenProps<InicioStackParamList, 'Detalle'>;
export type CrearScreenProps = BottomTabScreenProps<TabsParamList, 'Crear'>;
