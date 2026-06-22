import React from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';

const diccionarioIconos = {
  ahorro: require('../../assets/icono_ahorro.png'),
  comida: require('../../assets/icono_comida.png'),
  casa: require('../../assets/icono_casa.png'),
  gastos: require('../../assets/icono_gastos.png'),
  ocio: require('../../assets/icono_ocio.png'),
  salud: require('../../assets/icono_salud.png'),
  suscripciones: require('../../assets/icono_suscripciones.png'),
};

const Gasto = ({ gasto, handleEditar }) => {
  const { nombre, cantidad, categoria, fecha } = gasto;

  const formatearFecha = (time) => {
    const fechaNueva = new Date(time);
    const opciones = {
      year: 'numeric',
      month: 'long',
      day: '2-digit',
    };
    return fechaNueva.toLocaleDateString('es-ES', opciones);
  };

  const formatearCantidad = (monto) => {
    return `$${Number(monto).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`;
  };

  return (
    <Pressable onPress={() => handleEditar(gasto)}>
      <View style={styles.contenedor}>
        <View style={styles.contenido}>
          <Image style={styles.imagen} source={diccionarioIconos[categoria]} />
          
          <View style={styles.info}>
            <Text style={styles.categoria}>{categoria}</Text>
            <Text style={styles.nombre}>{nombre}</Text>
            <Text style={styles.fecha}>{formatearFecha(fecha)}</Text>
          </View>
        </View>

        <Text style={styles.cantidad}>{formatearCantidad(cantidad)}</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  contenedor: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 4,
  },
  contenido: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  imagen: {
    width: 55,
    height: 55,
    marginRight: 15,
  },
  info: {
    flex: 1,
  },
  categoria: {
    color: '#94A3B8',
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  nombre: {
    fontSize: 18,
    fontWeight: '700',
    color: '#475569',
    marginBottom: 2,
  },
  fecha: {
    fontSize: 14,
    color: '#94A3B8',
    fontWeight: '600'
  },
  cantidad: {
    fontSize: 20,
    fontWeight: '900',
    color: '#334155',
  }
});

export default Gasto;