import React from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';

const NuevoPresupuesto = ({ presupuesto, setPresupuesto, handleNuevoPresupuesto }) => {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.label}>Agregar Presupuesto</Text>
      
      <TextInput
        style={styles.input}
        keyboardType='numeric'
        placeholder='Agrega tu presupuesto: Ej 5000'
        placeholderTextColor="#bababa"
        value={presupuesto}
        onChangeText={setPresupuesto}
      />
      
      <Pressable style={styles.boton} onPress={handleNuevoPresupuesto}>
        <Text style={styles.btnText}>Presupuesto</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: { 
    paddingHorizontal: 20,
    backgroundColor: '#FFF',
    borderRadius: 10,
    paddingVertical: 40,
    marginHorizontal: 20,
    marginTop: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5 
  },
  label: {
    textAlign: 'center',
    fontSize: 35,
    color: "#3b82f6",
    marginBottom: 10,
    fontWeight: 'bold'
  },
  input: {
    backgroundColor: '#F5F5F5',
    padding: 15,
    borderRadius: 10,
    textAlign: "center",
    marginTop: 20,
    fontSize: 16,
  },
  boton: {
    marginTop: 30,
    backgroundColor: '#1048A4',
    padding: 15,
    borderRadius: 10
  },
  btnText: {
    color: '#FFF',
    textAlign: 'center',
    textTransform: 'uppercase',
    fontWeight: 'bold',
    fontSize: 16,
  }
});

export default NuevoPresupuesto;