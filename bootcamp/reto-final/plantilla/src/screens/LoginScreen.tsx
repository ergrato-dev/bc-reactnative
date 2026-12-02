import React, { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useAuth } from '../stores/authStore';
import { DOMINIO } from '../config';
import { theme } from '../theme';

export function LoginScreen(): React.JSX.Element {
  const entrar = useAuth((s) => s.entrar);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [cargando, setCargando] = useState(false);

  const onEntrar = async () => {
    setCargando(true);
    setError(null);
    try {
      await entrar(username.trim(), password);
    } catch {
      setError('Usuario o contraseña incorrectos (están en tu FICHA.md). ¿La API está corriendo?');
    } finally {
      setCargando(false);
    }
  };

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>🚑 Rescate</Text>
      <Text style={styles.subtitulo}>{DOMINIO}</Text>
      <TextInput
        style={styles.input}
        placeholder="Usuario"
        placeholderTextColor={theme.colors.textMuted}
        autoCapitalize="none"
        value={username}
        onChangeText={setUsername}
      />
      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        placeholderTextColor={theme.colors.textMuted}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        onSubmitEditing={onEntrar}
      />
      {error && <Text style={styles.error}>{error}</Text>}
      <Pressable style={styles.boton} onPress={onEntrar} disabled={cargando} accessibilityRole="button">
        {cargando ? <ActivityIndicator color={theme.colors.text} /> : <Text style={styles.textoBoton}>Entrar</Text>}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    padding: theme.spacing.xl,
    gap: theme.spacing.md,
    backgroundColor: theme.colors.background,
  },
  titulo: { color: theme.colors.text, fontSize: theme.fontSize.xxl, fontWeight: '800', textAlign: 'center' },
  subtitulo: { color: theme.colors.textSecondary, fontSize: theme.fontSize.lg, textAlign: 'center', marginBottom: theme.spacing.lg },
  input: {
    backgroundColor: theme.colors.surface,
    color: theme.colors.text,
    borderColor: theme.colors.border,
    borderWidth: 1,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    fontSize: theme.fontSize.md,
  },
  error: { color: theme.colors.danger, fontSize: theme.fontSize.sm },
  boton: { backgroundColor: theme.colors.primary, borderRadius: theme.radius.md, padding: theme.spacing.md, alignItems: 'center' },
  textoBoton: { color: theme.colors.text, fontSize: theme.fontSize.md, fontWeight: '700' },
});
