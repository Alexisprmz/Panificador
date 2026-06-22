import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert, SafeAreaView } from 'react-native';
import { Picker } from '@react-native-picker/picker';

const FormularioGasto = ({ handleGasto, setModalVisible, gastoEditar, setGastoEditar, eliminarGasto }) => {
  const [nombre, setNombre] = useState('');
  const [cantidad, setCantidad] = useState('');
  const [categoria, setCategoria] = useState('');
  const [id, setId] = useState('');
  const [fecha, setFecha] = useState('');

  useEffect(() => {
    if (gastoEditar?.nombre) {
      setNombre(gastoEditar.nombre);
      setCantidad(String(gastoEditar.cantidad));
      setCategoria(gastoEditar.categoria);
      setId(gastoEditar.id);
      setFecha(gastoEditar.fecha);
    }
  }, [gastoEditar]);

  const handleSubmit = () => {
    if ([nombre, cantidad, categoria].includes('') || Number(cantidad) <= 0) {
      Alert.alert('Error', 'Todos los campos son obligatorios y el monto debe ser mayor a 0');
      return;
    }

    handleGasto({
      nombre,
      cantidad: Number(cantidad),
      categoria,
      ...(id && { id, fecha }),
    });
  };

  const handleCancelar = () => {
    setModalVisible(false);
    setGastoEditar({});
  };

  const confirmarEliminar = () => {
    Alert.alert(
      '¿Deseas eliminar este gasto?',
      'Un gasto eliminado no se puede recuperar',
      [
        { text: 'No', style: 'cancel' },
        { 
          text: 'Sí, Eliminar', 
          style: 'destructive',
          onPress: () => {
            eliminarGasto(id); 
          } 
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.contenedor}>
      {/* Barra superior de navegación */}
      <View style={styles.barraNavegacion}>
        <Pressable style={styles.btnCancelar} onPress={handleCancelar}>
          <Text style={styles.btnTextoNavegacion}>CANCELAR</Text>
        </Pressable>

        {id ? (
          <Pressable style={styles.btnEliminar} onPress={confirmarEliminar}>
            <Text style={styles.btnTextoNavegacion}>ELIMINAR</Text>
          </Pressable>
        ) : (
          <View style={styles.btnNavVacio} />
        )}
      </View>

      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>
          {id ? 'Editar Gasto' : 'Nuevo Gasto'}
        </Text>

        <View style={styles.campo}>
          <Text style={styles.label}>Nombre Gasto</Text>
          <TextInput
            style={styles.input}
            placeholder='Ej. Comida, Alquiler, etc.'
            placeholderTextColor="#BBBBBB"
            value={nombre}
            onChangeText={setNombre}
          />
        </View>

        <View style={styles.campo}>
          <Text style={styles.label}>Cantidad Gasto</Text>
          <TextInput
            style={styles.input}
            keyboardType='numeric'
            placeholder='Ej. 300'
            placeholderTextColor="#BBBBBB"
            value={cantidad}
            onChangeText={setCantidad}
          />
        </View>

        <View style={styles.campo}>
          <Text style={styles.label}>Categoría</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={categoria}
              onValueChange={(itemValue) => setCategoria(itemValue)}
            >
              <Picker.Item label="-- Seleccione --" value="" />
              <Picker.Item label="Ahorro" value="ahorro" />
              <Picker.Item label="Comida" value="comida" />
              <Picker.Item label="Casa" value="casa" />
              <Picker.Item label="Gastos Varios" value="gastos" />
              <Picker.Item label="Ocio" value="ocio" />
              <Picker.Item label="Salud" value="salud" />
              <Picker.Item label="Suscripciones" value="suscripciones" />
            </Picker>
          </View>
        </View>

        <Pressable style={styles.btnSubmit} onPress={handleSubmit}>
          <Text style={styles.btnSubmitTexto}>
            {id ? 'GUARDAR CAMBIOS GASTO' : 'AGREGAR GASTO'}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    backgroundColor: '#1048A4', 
    flex: 1,
  },
  barraNavegacion: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  btnCancelar: {
    backgroundColor: '#D5216A', 
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 4,
    minWidth: 130,
    alignItems: 'center',
  },
  btnEliminar: {
    backgroundColor: '#EF4444', 
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 4,
    minWidth: 130,
    alignItems: 'center',
  },
  btnNavVacio: {
    minWidth: 130, 
  },
  btnTextoNavegacion: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 15,
    textAlign: 'center',
  },
  tarjeta: {
    flex: 1,
    backgroundColor: '#FFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 25,
    paddingTop: 35,
  },
  titulo: {
    textAlign: 'center',
    fontSize: 28,
    fontWeight: 'bold',
    color: '#64748B',
    marginBottom: 30,
  },
  campo: {
    marginBottom: 25,
  },
  label: {
    color: '#3B82F6',
    textTransform: 'uppercase',
    fontWeight: '900',
    fontSize: 14,
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#F5F5F5',
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
    color: '#333'
  },
  pickerContainer: {
    backgroundColor: '#F5F5F5',
    borderRadius: 10,
    overflow: 'hidden',
  },
  btnSubmit: {
    backgroundColor: '#3B82F6',
    paddingVertical: 15,
    borderRadius: 10,
    marginTop: 20,
  },
  btnSubmitTexto: {
    textAlign: 'center',
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
    textTransform: 'uppercase',
  },
});

export default FormularioGasto;