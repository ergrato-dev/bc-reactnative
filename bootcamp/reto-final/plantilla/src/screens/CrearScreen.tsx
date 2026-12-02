import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import { CATEGORIAS } from '../config';
import { useCrear } from '../hooks/use__Coleccion__';
import type { CrearScreenProps } from '../navigation/types';
import { esquema__Tipo__, type Entrada__Tipo__, type Salida__Tipo__ } from '../schemas/esquema__Tipo__';
import { theme } from '../theme';

export function CrearScreen({ navigation }: CrearScreenProps): React.JSX.Element {
  const crear = useCrear();
  const [errorApi, setErrorApi] = useState<string | null>(null);
  const {
    control,
    handleSubmit,
    getValues,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Entrada__Tipo__, unknown, Salida__Tipo__>({
//@@m6:v0
//@@m6:otras
    resolver: zodResolver(esquema__Tipo__),
//@@m6:fin
    defaultValues: { nombre: '', __texto__: '' },
  });

  const onSubmit = async (datos: Salida__Tipo__) => {
    setErrorApi(null);
    try {
      await crear.mutateAsync(datos);
      reset();
      navigation.navigate('Inicio', { screen: 'Lista' });
    } catch (e) {
      const msg = axios.isAxiosError(e) ? (e.response?.data?.error ?? e.message) : String(e);
      setErrorApi(`La API rechazó el registro: ${msg}`);
    }
  };

  return (
    <ScrollView style={styles.contenedor} contentContainerStyle={{ gap: theme.spacing.md }}>
      <Text style={styles.label}>Nombre</Text>
      <Controller
        control={control}
        name="nombre"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput style={styles.input} value={value} onChangeText={onChange} onBlur={onBlur} />
        )}
      />
      {errors.nombre && <Text style={styles.error}>{errors.nombre.message}</Text>}

      <Text style={styles.label}>__Texto__</Text>
      <Controller
        control={control}
        name="__texto__"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput style={styles.input} value={value} onChangeText={onChange} onBlur={onBlur} />
        )}
      />
      {errors.__texto__ && <Text style={styles.error}>{errors.__texto__.message}</Text>}

      <Text style={styles.label}>__Numero__</Text>
      <Controller
        control={control}
        name="__numero__"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={value === undefined ? '' : String(value)}
            onChangeText={onChange}
            onBlur={onBlur}
          />
        )}
      />
      {errors.__numero__ && <Text style={styles.error}>{errors.__numero__.message}</Text>}

      <Text style={styles.label}>__Categoria__</Text>
      <Controller
        control={control}
        name="__categoria__"
        render={({ field: { onChange, value } }) => (
          <View style={styles.chips}>
            {CATEGORIAS.map((c) => (
              <Pressable
                key={c}
                onPress={() => onChange(c)}
                style={[styles.chip, value === c && styles.chipActivo]}
                accessibilityRole="button"
              >
                <Text style={styles.textoChip}>{c}</Text>
              </Pressable>
            ))}
          </View>
        )}
      />
      {errors.__categoria__ && <Text style={styles.error}>{errors.__categoria__.message}</Text>}

      {errorApi && <Text style={styles.error}>{errorApi}</Text>}
      <Pressable
        style={styles.boton}
        disabled={isSubmitting}
        accessibilityRole="button"
//@@m6:v2
        onPress={() => onSubmit(getValues() as Salida__Tipo__)}
//@@m6:otras
        onPress={handleSubmit(onSubmit)}
//@@m6:fin
      >
        <Text style={styles.textoBoton}>{isSubmitting ? 'Guardando...' : 'Guardar'}</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenedor: { flex: 1, padding: theme.spacing.md, backgroundColor: theme.colors.background },
  label: { color: theme.colors.textSecondary, fontSize: theme.fontSize.sm, marginBottom: -theme.spacing.sm },
  input: {
    backgroundColor: theme.colors.surface,
    color: theme.colors.text,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    fontSize: theme.fontSize.md,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm },
  chip: { borderWidth: 1, borderColor: theme.colors.border, borderRadius: theme.radius.full, paddingVertical: 6, paddingHorizontal: 14 },
  chipActivo: { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary },
  textoChip: { color: theme.colors.text },
  error: { color: theme.colors.danger, fontSize: theme.fontSize.sm },
  boton: { backgroundColor: theme.colors.success, borderRadius: theme.radius.md, padding: theme.spacing.md, alignItems: 'center' },
  textoBoton: { color: theme.colors.background, fontSize: theme.fontSize.md, fontWeight: '800' },
});
