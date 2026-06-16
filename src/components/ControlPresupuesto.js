import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';

const ControlPresupuesto = ({ presupuesto, gastos }) => {
  const [disponible, setDisponible] = useState(0);
  const [gastado, setGastado] = useState(0);

  useEffect(() => {
    const totalGastado = gastos.reduce((total, gasto) => Number(gasto.cantidad) + total, 0);
    const totalDisponible = Number(presupuesto) - totalGastado;
    setGastado(totalGastado);
    setDisponible(totalDisponible);
  }, [gastos, presupuesto]);

  // Formato: $Xxxx
  const formatearCantidad = (cantidad) => {
    return `$${Number(cantidad).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
  };

  return (
    <View style={styles.contenedor}>
      <Text style={styles.subtitulo}>Progreso de Gastos (Próximamente)</Text>

      <View style={styles.contenidoTexto}>
        <Text style={styles.valor}>
          <Text style={styles.label}>Presupuesto:</Text> {formatearCantidad(presupuesto)}
        </Text>

        <Text style={styles.valor}>
          <Text style={styles.label}>Disponible:</Text> {formatearCantidad(disponible)}
        </Text>

        <Text style={styles.valor}>
          <Text style={styles.label}>Gastado:</Text> {formatearCantidad(gastado)}
        </Text>
      </View>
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
    marginTop: -20, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
  },
  subtitulo: {
    textAlign: 'center',
    color: '#64748B',
    fontWeight: '600',
    marginBottom: 30,
    fontSize: 16,
    textTransform: 'none', 
  },
  contenidoTexto: {
    gap: 18, 
  },
  valor: {
    fontSize: 24,
    textAlign: 'center',
    color: '#334155', 
    fontWeight: '500',
  },
  label: {
    fontWeight: '700', 
    color: '#3B82F6', 
  }
});

export default ControlPresupuesto;