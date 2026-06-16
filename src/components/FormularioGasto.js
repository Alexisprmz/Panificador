import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert, Platform } from 'react-native';

const FormularioGasto = ({ handleGasto }) => {
  const [nombre, setNombre] = useState('');
  const [cantidad, setCantidad] = useState('');

  const handleSubmit = () => {
    if ([nombre, cantidad].includes('') || Number(cantidad) <= 0) {
      Alert.alert('Error', 'Todos los campos son obligatorios y la cantidad debe ser válida');
      return;
    }
    handleGasto({ 
      nombre, 
      cantidad: Number(cantidad), 
      id: Date.now() 
    });
    setNombre('');
    setCantidad('');
  };

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Nuevo Gasto</Text>

      <View style={styles.campo}>
        <Text style={styles.label}>NOMBRE GASTO</Text>
        <TextInput 
          style={styles.input}
          placeholder='Ej. Comida, Transporte, Ropa'
          placeholderTextColor="#94A3B8"
          value={nombre}
          onChangeText={setNombre}
        />
      </View>

      <View style={styles.campo}>
        <Text style={styles.label}>CANTIDAD GASTO</Text>
        <TextInput 
          style={styles.input}
          placeholder='Ej. 300'
          placeholderTextColor="#94A3B8"
          keyboardType='numeric'
          value={cantidad}
          onChangeText={setCantidad}
        />
      </View>

      <Pressable style={styles.btnSubmit} onPress={handleSubmit}>
        <Text style={styles.btnSubmitText}>AGREGAR GASTO</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: '#FFF',
    marginHorizontal: 15,
    borderRadius: 18,
    paddingVertical: 35,
    paddingHorizontal: 25,
    marginTop: 40,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  titulo: {
    textAlign: 'center',
    fontSize: 28,
    fontWeight: Platform.OS === 'ios' ? '900' : 'bold', 
    color: '#3B82F6', 
    marginBottom: 35,
  },
  campo: {
    marginBottom: 25,
  },
  label: {
    color: '#3B82F6', 
    textTransform: 'uppercase', 
    fontWeight: 'bold',
    fontSize: 14,
    marginBottom: 10,
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: '#F1F5F9', 
    paddingVertical: 18, 
    paddingHorizontal: 20,
    borderRadius: 12, 
    fontSize: 16,
    color: '#1E293B', 
    fontWeight: '500',
  },
  btnSubmit: {
    backgroundColor: '#1D4ED8',
    paddingVertical: 18,
    borderRadius: 12,
    marginTop: 15,
  },
  btnSubmitText: {
    color: '#FFF',
    textAlign: 'center',
    fontWeight: 'bold',
    textTransform: 'uppercase', 
    fontSize: 16,
    letterSpacing: 1, 
  }
});

export default FormularioGasto;