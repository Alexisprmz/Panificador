import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import Gasto from './Gasto';

const ListaGastos = ({ gastos, handleEditar }) => {
  return (
    <View style={styles.contenedor}>
      {gastos.length > 0 ? (
        <>
          <Text style={styles.titulo}>Gastos</Text>
          <FlatList
            scrollEnabled={false}
            data={gastos}
            keyExtractor={item => String(item.id)}
            renderItem={({ item }) => (
              <Gasto
                gasto={item}
                handleEditar={handleEditar}
              />
            )}
          />
        </>
      ) : (
        <Text style={styles.noGastos}>No hay gastos aún</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    marginTop: 25,
    marginHorizontal: 15,
  },
  titulo: {
    color: '#374151',
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 15,
    textAlign: 'left',
  },
  noGastos: {
    marginVertical: 30,
    textAlign: 'center',
    fontSize: 18,
    color: '#94A3B8',
    fontWeight: '600'
  },
});

export default ListaGastos;