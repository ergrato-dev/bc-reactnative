import React, { useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Tarjeta__Tipo__ } from '../components/Tarjeta__Tipo__';
import { useLista } from '../hooks/use__Coleccion__';
import type { ListaScreenProps } from '../navigation/types';
import { theme } from '../theme';

export function ListaScreen({ navigation }: ListaScreenProps): React.JSX.Element {
  const [busqueda, setBusqueda] = useState('');
  const { data, isLoading, isError, refetch } = useLista();

  const filtrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return (data ?? []).filter((x) => x.nombre.toLowerCase().includes(q));
  }, [data, busqueda]);

  const abrir = (id: number) => {
//@@m3:v1
    navigation.navigate('Detalles', { id });
//@@m3:otras
    navigation.navigate('Detalle', { id });
//@@m3:fin
  };

  if (isLoading) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator color={theme.colors.primary} size="large" />
      </View>
    );
  }

//@@m5:v2
//@@m5:otras
  if (isError) {
    return (
      <View style={styles.centro}>
        <Text style={styles.error}>No se pudo cargar la lista de __coleccion__.</Text>
        <Pressable style={styles.boton} onPress={() => refetch()} accessibilityRole="button">
          <Text style={styles.textoBoton}>Reintentar</Text>
        </Pressable>
      </View>
    );
  }

//@@m5:fin
  return (
    <View style={styles.contenedor}>
      <TextInput
        style={styles.buscador}
        placeholder="Buscar __coleccion__..."
        placeholderTextColor={theme.colors.textMuted}
        value={busqueda}
//@@m2:v1
//@@m2:otras
        onChangeText={setBusqueda}
//@@m2:fin
      />
      <FlatList
        data={filtrados}
//@@m2:v0
        keyExtractor={(item) => item.nombre}
//@@m2:otras
        keyExtractor={(item) => String(item.id)}
//@@m2:fin
        renderItem={({ item }) => <Tarjeta__Tipo__ item={item} onPress={() => abrir(item.id)} />}
        ListEmptyComponent={<Text style={styles.vacio}>Sin resultados.</Text>}
        contentContainerStyle={{ paddingBottom: theme.spacing.xl }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, padding: theme.spacing.md, backgroundColor: theme.colors.background },
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: theme.spacing.md, backgroundColor: theme.colors.background },
  buscador: {
    backgroundColor: theme.colors.surface,
    color: theme.colors.text,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    fontSize: theme.fontSize.md,
  },
  vacio: { color: theme.colors.textMuted, textAlign: 'center', marginTop: theme.spacing.xl },
  error: { color: theme.colors.danger, fontSize: theme.fontSize.md },
  boton: { backgroundColor: theme.colors.primary, borderRadius: theme.radius.md, paddingVertical: theme.spacing.sm, paddingHorizontal: theme.spacing.lg },
  textoBoton: { color: theme.colors.text, fontWeight: '700' },
});
