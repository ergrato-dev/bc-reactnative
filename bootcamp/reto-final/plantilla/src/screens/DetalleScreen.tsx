import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useDetalle } from '../hooks/use__Coleccion__';
import type { DetalleScreenProps } from '../navigation/types';
import { theme } from '../theme';

export function DetalleScreen({ route }: DetalleScreenProps): React.JSX.Element {
  const { id } = route.params;
  const { data, isLoading, isError } = useDetalle(id);

  if (isLoading) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator color={theme.colors.primary} size="large" />
      </View>
    );
  }
  if (isError || !data) {
    return (
      <View style={styles.centro}>
        <Text style={styles.error}>No se pudo cargar el registro #{id}.</Text>
      </View>
    );
  }

  return (
    <View style={styles.contenedor}>
      <Text style={styles.id}>#{data.id}</Text>
      <Text style={styles.nombre}>{data.nombre}</Text>
      <Text style={styles.campo}>__Texto__: {data.__texto__}</Text>
      <Text style={styles.campo}>__Numero__: {data.__numero__}</Text>
      <Text style={styles.campo}>__Categoria__: {data.__categoria__}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, padding: theme.spacing.lg, gap: theme.spacing.sm, backgroundColor: theme.colors.background },
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.colors.background },
  id: { color: theme.colors.textMuted, fontSize: theme.fontSize.sm },
  nombre: { color: theme.colors.text, fontSize: theme.fontSize.xxl, fontWeight: '800', marginBottom: theme.spacing.md },
  campo: { color: theme.colors.textSecondary, fontSize: theme.fontSize.lg },
  error: { color: theme.colors.danger, fontSize: theme.fontSize.md },
});
