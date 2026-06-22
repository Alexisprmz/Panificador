import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';

const FiltrarGasto = ({ filtro, setFiltro }) => {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.label}>Filtrar Gastos</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={filtro}
          onValueChange={(itemValue) => setFiltro(itemValue)}
        >
          <Picker.Item label="-- Todos --" value="" />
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
  );
};

const styles = StyleSheet.create({
  contenedor: {
    marginTop: 20,
    marginHorizontal: 15,
  },
  label: {
    color: '#3B82F6',
    textTransform: 'uppercase',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 10
  },
  pickerContainer: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  }
});

export default FiltrarGasto;