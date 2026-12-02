import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useFavoritos } from '../stores/favoritosStore';
import { theme } from '../theme';
import type { __Tipo__ } from '../types';

interface Props {
  item: __Tipo__;
  onPress?: () => void;
}

export function Tarjeta__Tipo__({ item, onPress }: Props): React.JSX.Element {
  const toggle = useFavoritos((s) => s.toggle);
//@@m4:v1
  const esFavorito = useFavoritos.getState().ids.includes(item.id);
//@@m4:otras
  const ids = useFavoritos((s) => s.ids);
  const esFavorito = ids.includes(item.id);
//@@m4:fin

  return (
    <View style={styles.fila}>
      <Pressable onPress={onPress} style={styles.contenido} accessibilityRole="button">
        <View style={styles.avatar}>
          <Text style={styles.inicial}>{item.nombre.charAt(0).toUpperCase()}</Text>
        </View>
        <View style={styles.info}>
          <Text style={styles.nombre} numberOfLines={1}>
            {item.nombre}
          </Text>
          <Text style={styles.detalle} numberOfLines={1}>
            {item.__texto__} · __Numero__: {item.__numero__}
          </Text>
          <Text style={styles.etiqueta}>{item.__categoria__}</Text>
        </View>
      </Pressable>
      <Pressable
        onPress={() => toggle(item.id)}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel={esFavorito ? 'Quitar de favoritos' : 'Agregar a favoritos'}
      >
        <Text style={styles.estrella}>{esFavorito ? '★' : '☆'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  fila: {
//@@m1:v0
    flexDirection: 'column',
//@@m1:otras
    flexDirection: 'row',
//@@m1:fin
    alignItems: 'center',
    gap: theme.spacing.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
  },
  contenido: {
//@@m1:v1
    flex: 0,
//@@m1:otras
    flex: 1,
//@@m1:fin
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.primary,
//@@m1:v2
    alignItems: 'flex-start',
    justifyContent: 'flex-end',
//@@m1:otras
    alignItems: 'center',
    justifyContent: 'center',
//@@m1:fin
  },
  inicial: { color: theme.colors.text, fontSize: theme.fontSize.lg, fontWeight: '700' },
  info: { flex: 1, gap: 2 },
  nombre: { color: theme.colors.text, fontSize: theme.fontSize.md, fontWeight: '600' },
  detalle: { color: theme.colors.textSecondary, fontSize: theme.fontSize.sm },
  etiqueta: { color: theme.colors.warning, fontSize: theme.fontSize.xs, textTransform: 'uppercase' },
  estrella: { color: theme.colors.warning, fontSize: 26 },
});
