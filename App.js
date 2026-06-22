import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, SafeAreaView, Alert, ScrollView, Modal, Pressable, Text } from 'react-native';
import Header from './src/components/Header';
import NuevoPresupuesto from './src/components/NuevoPresupuesto';
import ControlPresupuesto from './src/components/ControlPresupuesto';
import FormularioGasto from './src/components/FormularioGasto';
import ListaGastos from './src/components/ListaGastos';
import FiltrarGasto from './src/components/FiltrarGasto';

export default function App() {
  const [presupuesto, setPresupuesto] = useState('');
  const [isValidPresupuesto, setIsValidPresupuesto] = useState(false);
  const [gastos, setGastos] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [gastoEditar, setGastoEditar] = useState({});
  const [filtro, setFiltro] = useState('');

  const handleNuevoPresupuesto = () => {
    const cantidad = Number(presupuesto);
    if (cantidad <= 0 || isNaN(cantidad)) {
      Alert.alert('Error', 'El Presupuesto debe ser una cantidad mayor a 0');
      return;
    }
    setIsValidPresupuesto(true);
  };

  const handleGasto = (gasto) => {
    if (gasto.id) {
      // Editar gasto existente
      const gastosActualizados = gastos.map(gastoState =>
        gastoState.id === gasto.id ? gasto : gastoState
      );
      setGastos(gastosActualizados);
      setGastoEditar({});
    } else {
      // Nuevo gasto
      gasto.id = Date.now().toString();
      gasto.fecha = Date.now();
      setGastos([...gastos, gasto]);
    }
    setModalVisible(false);
  };

  const eliminarGasto = (id) => {
    Alert.alert(
      '¿Deseas eliminar este gasto?',
      'Un gasto eliminado no se puede recuperar',
      [
        { text: 'No', style: 'cancel' },
        { 
          text: 'Sí, Eliminar', 
          onPress: () => {
            const gastosActualizados = gastos.filter(gastoState => gastoState.id !== id);
            setGastos(gastosActualizados);
            setModalVisible(false);
            setGastoEditar({});
          } 
        }
      ]
    );
  };

  const handleEditar = (gasto) => {
    setGastoEditar(gasto);
    setModalVisible(true);
  };

  const reiniciarApp = () => {
    Alert.alert(
      '¿Deseas reiniciar la aplicación?',
      'Esto borrará tu presupuesto y todos tus gastos actuales',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Sí, Reiniciar',
          onPress: () => {
            setPresupuesto('');
            setGastos([]);
            setIsValidPresupuesto(false);
            setFiltro('');
          }
        }
      ]
    );
  };

  const gastosFiltrados = filtro ? gastos.filter(g => g.categoria === filtro) : gastos;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      
      <ScrollView style={styles.content}>
        <Header />

        <View style={styles.mainContent}>
          {isValidPresupuesto ? (
            <>
              <ControlPresupuesto
                presupuesto={Number(presupuesto)}
                gastos={gastos}
                reiniciarApp={reiniciarApp}
              />
              <FiltrarGasto filtro={filtro} setFiltro={setFiltro} />
              <ListaGastos
                gastos={gastosFiltrados}
                eliminarGasto={eliminarGasto}
                handleEditar={handleEditar}
              />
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

      {isValidPresupuesto && (
        <Pressable
          style={styles.btnFlotante}
          onPress={() => {
            setGastoEditar({});
            setModalVisible(true);
          }}
        >
          <Text style={styles.btnFlotanteTexto}>+</Text>
        </Pressable>
      )}

      <Modal
        animationType='slide'
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(false);
          setGastoEditar({});
        }}
      >
        <FormularioGasto
          handleGasto={handleGasto}
          setModalVisible={setModalVisible}
          gastoEditar={gastoEditar}
          setGastoEditar={setGastoEditar}
          eliminarGasto={eliminarGasto}
        />
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5'
  },
  content: {
    flex: 1,
  },
  mainContent: {
    flex: 1,
    paddingBottom: 40
  },
  btnFlotante: {
    backgroundColor: '#06B6D4',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: 30,
    right: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  btnFlotanteTexto: {
    color: '#FFF',
    fontSize: 35,
    fontWeight: 'bold',
    top: -2 
  }
});