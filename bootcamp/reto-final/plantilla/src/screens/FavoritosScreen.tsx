import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Tarjeta__Tipo__ } from '../components/Tarjeta__Tipo__';
import { useLista } from '../hooks/use__Coleccion__';
import { useFavoritos } from '../stores/favoritosStore';
import { theme } from '../theme';

export function FavoritosScreen(): React.JSX.Element {
  const ids = useFavoritos((s) => s.ids);
  const { data } = useLista();
  const favoritos = (data ?? []).filter((x) => ids.includes(x.id));

  return (
    <View style={styles.contenedor}>
      <Text style={styles.contador}>
        {ids.length} {ids.length === 1 ? 'favorito' : 'favoritos'}
      </Text>
      <FlatList
        data={favoritos}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <Tarjeta__Tipo__ item={item} />}
        ListEmptyComponent={<Text style={styles.vacio}>Aún no tienes favoritos. Toca ☆ en la lista.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, padding: theme.spacing.md, backgroundColor: theme.colors.background },
  contador: { color: theme.colors.textSecondary, marginBottom: theme.spacing.md },
  vacio: { color: theme.colors.textMuted, textAlign: 'center', marginTop: theme.spacing.xl },
});
