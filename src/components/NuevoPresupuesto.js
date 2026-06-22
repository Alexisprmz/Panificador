import React from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';

const NuevoPresupuesto = ({ presupuesto, setPresupuesto, handleNuevoPresupuesto }) => {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.label}>Definir Presupuesto</Text>
      
      <TextInput
        style={styles.input}
        keyboardType='numeric'
        placeholder='Agrega tu presupuesto: Ej 5000'
        placeholderTextColor="#bababa"
        value={presupuesto}
        onChangeText={setPresupuesto}
      />
      
      <Pressable style={styles.boton} onPress={handleNuevoPresupuesto}>
        <Text style={styles.btnText}>AGREGAR PRESUPUESTO</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: { 
    paddingHorizontal: 20,
    backgroundColor: '#FFF',
    borderRadius: 18, 
    paddingVertical: 40,
    marginHorizontal: 15,
    marginTop: -30, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8 
  },
  label: {
    textAlign: 'center',
    fontSize: 28,
    color: "#64748B", 
    marginBottom: 10,
    fontWeight: 'normal'
  },
  input: {
    backgroundColor: '#F5F5F5',
    padding: 15,
    borderRadius: 10,
    textAlign: "center",
    marginTop: 20,
    fontSize: 18,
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