// Panel del jugador: lee el marcador que escribe `node reto.mjs verificar`.
// No necesitas tocar este archivo.
import React from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { API_URL } from '../config';
import { useAuth } from '../stores/authStore';
import { theme } from '../theme';
import type { EstadoReto } from '../types';

export function PanelScreen(): React.JSX.Element {
  const usuario = useAuth((s) => s.usuario);
  const { data, isError } = useQuery({
    queryKey: ['reto', 'estado'],
    queryFn: async () => (await axios.get<EstadoReto>(`${API_URL}/reto/estado`)).data,
    refetchInterval: 3000,
  });

  if (!data) {
    return (
      <View style={styles.centro}>
        {isError ? <Text style={styles.texto}>Sin conexión con la API del reto.</Text> : <ActivityIndicator />}
      </View>
    );
  }

  const progreso = Math.min(1, data.xp / data.maxXp);
  return (
    <ScrollView style={styles.contenedor} contentContainerStyle={{ gap: theme.spacing.md }}>
      {data.jefe.activo && (
        <View style={styles.jefe}>
          <Text style={styles.textoJefe}>👾 ¡El jefe final está atacando la API! Usa la app y resiste.</Text>
        </View>
      )}
      <Text style={styles.dominio}>🚑 Rescate de {data.dominio}</Text>
      <Text style={styles.texto}>Jugador: {usuario?.nombre ?? '—'}</Text>
      <View style={styles.tarjeta}>
        <Text style={styles.nivel}>{data.nivel}</Text>
        <View style={styles.barra}>
          <View style={[styles.relleno, { width: `${progreso * 100}%` }]} />
        </View>
        <Text style={styles.texto}>
          {data.xp} XP{data.siguiente ? ` · ${data.siguiente.xp - data.xp} para ${data.siguiente.nivel}` : ' · ¡nivel máximo!'}
        </Text>
      </View>
      <View style={styles.tarjeta}>
        {data.misiones.map((m) => (
          <View key={m.n} style={styles.mision}>
            <Text style={styles.emoji}>{m.ok ? m.emoji : '🔒'}</Text>
            <Text style={[styles.texto, styles.flex1, m.ok && styles.ok]}>
              {m.n <= 8 ? m.n + '. ' : ''}{m.titulo}
            </Text>
            {m.pistas > 0 && <Text style={styles.pistas}>💡{m.pistas}</Text>}
          </View>
        ))}
      </View>
      <View style={[styles.tarjeta, styles.insignias]}>
        {data.insignias.length === 0 ? (
          <Text style={styles.texto}>Aún sin insignias.</Text>
        ) : (
          data.insignias.map((i) => (
            <Text key={i.nombre} style={styles.insignia}>
              {i.emoji} {i.nombre}
            </Text>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, padding: theme.spacing.md, backgroundColor: theme.colors.background },
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.colors.background },
  dominio: { color: theme.colors.text, fontSize: theme.fontSize.xl, fontWeight: '800' },
  tarjeta: { backgroundColor: theme.colors.surface, borderRadius: theme.radius.lg, padding: theme.spacing.md, gap: theme.spacing.sm },
  nivel: { color: theme.colors.warning, fontSize: theme.fontSize.lg, fontWeight: '800' },
  barra: { height: 14, backgroundColor: theme.colors.border, borderRadius: theme.radius.full, overflow: 'hidden' },
  relleno: { height: '100%', backgroundColor: theme.colors.success },
  mision: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm },
  emoji: { fontSize: 20, width: 28 },
  flex1: { flex: 1 },
  ok: { color: theme.colors.success },
  pistas: { color: theme.colors.textMuted, fontSize: theme.fontSize.sm },
  insignias: { flexDirection: 'row', flexWrap: 'wrap' },
  insignia: { color: theme.colors.text, backgroundColor: theme.colors.border, borderRadius: theme.radius.full, paddingVertical: 4, paddingHorizontal: 10 },
  texto: { color: theme.colors.textSecondary, fontSize: theme.fontSize.md },
  jefe: { backgroundColor: theme.colors.danger, borderRadius: theme.radius.md, padding: theme.spacing.md },
  textoJefe: { color: theme.colors.text, fontWeight: '800' },
});
