import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Svg, { Circle, Text as SvgText } from 'react-native-svg';

const ControlPresupuesto = ({ presupuesto, gastos, reiniciarApp }) => {
  const [disponible, setDisponible] = useState(0);
  const [gastado, setGastado] = useState(0);

  useEffect(() => {
    const totalGastado = gastos.reduce((total, gasto) => total + gasto.cantidad, 0);
    const totalDisponible = presupuesto - totalGastado;
    
    setGastado(totalGastado);
    setDisponible(totalDisponible);
  }, [gastos, presupuesto]);

  const formatearCantidad = (cantidad) => {
    return `$${Number(cantidad).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`;
  };
  const radio = 90;
  const circunferencia = 2 * Math.PI * radio;
  const strokeDashoffset = circunferencia; 

  return (
    <View style={styles.contenedor}>
      <View style={styles.centrarGrafica}>
        <Svg width="220" height="220" viewBox="0 0 220 220">
          <Circle
            cx="110"
            cy="110"
            r={radio}
            stroke="#F5F5F5"
            strokeWidth="18"
            fill="transparent"
          />
          <Circle
            cx="110"
            cy="110"
            r={radio}
            stroke="#3B82F6"
            strokeWidth="18"
            fill="transparent"
            strokeDasharray={circunferencia}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            transform="rotate(-90 110 110)"
          />
          <SvgText
            x="110"
            y="125" 
            textAnchor="middle"
            fontSize="26"
            fontWeight="bold"
            fill="#64748B"
          >
            Progreso
          </SvgText>
        </Svg>

        <Pressable style={styles.btnReiniciar} onPress={reiniciarApp}>
          <Text style={styles.btnReiniciarTexto}>REINICIAR APP</Text>
        </Pressable>
      </View>

      <View style={styles.contenidoTexto}>
        <Text style={styles.valor}>
          <Text style={styles.label}>Presupuesto: </Text>
          {formatearCantidad(presupuesto)}
        </Text>
        <Text style={styles.valor}>
          <Text style={styles.label}>Disponible: </Text>
          {formatearCantidad(disponible)}
        </Text>
        <Text style={styles.valor}>
          <Text style={styles.label}>Gastado: </Text>
          {formatearCantidad(gastado)}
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
    marginTop: -30, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
  },
  centrarGrafica: {
    alignItems: 'center',
    marginBottom: 20
  },
  btnReiniciar: {
    backgroundColor: '#DB2777',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginTop: 25,
    alignSelf: 'stretch'
  },
  btnReiniciarTexto: {
    color: '#FFF',
    fontWeight: 'bold',
    textAlign: 'center'
  },
  contenidoTexto: {
    marginTop: 10
  },
  valor: {
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 10,
    color: '#374151'
  },
  label: {
    fontWeight: 'bold',
    color: '#3B82F6'
  }
});

export default ControlPresupuesto;