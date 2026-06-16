import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, SafeAreaView, Alert, ScrollView } from 'react-native';
import Header from './src/components/Header';
import NuevoPresupuesto from './src/components/NuevoPresupuesto';
import ControlPresupuesto from './src/components/ControlPresupuesto';
import FormularioGasto from './src/components/FormularioGasto';

export default function App() {
  const [presupuesto, setPresupuesto] = useState('');
  const [isValidPresupuesto, setIsValidPresupuesto] = useState(false);
  const [gastos, setGastos] = useState([]);

  const handleNuevoPresupuesto = () => {
    const cantidad = Number(presupuesto);
    if (cantidad > 0) {
      setIsValidPresupuesto(true);
    } else {
      Alert.alert('Error', 'Presupuesto inválido. Ingresa una cantidad mayor a 0.');
    }
  };

  const handleGasto = (nuevoGasto) => {
    setGastos([...gastos, nuevoGasto]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <Header />
      
      <ScrollView bounces={false} contentContainerStyle={{ flexGrow: 1 }}>
        <View style={styles.content}>
          {isValidPresupuesto ? (
            <>
              <ControlPresupuesto presupuesto={presupuesto} gastos={gastos} />
              <FormularioGasto handleGasto={handleGasto} />
            </>
          ) : (
            <NuevoPresupuesto 
              presupuesto={presupuesto}
              setPresupuesto={setPresupuesto}
              handleNuevoPresupuesto={handleNuevoPresupuesto}
            />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#3B82F6',
  },
  content: {
    flex: 1,
    backgroundColor: '#F8FAFC', 
    paddingBottom: 20,
    marginTop: 30, 
  }
});