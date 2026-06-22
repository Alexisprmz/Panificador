import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';

const Header = () => {
  return (
    <View style={style.containerHeader}>
      <Text style={style.texto}>PLANIFICADOR DE GASTOS</Text>
    </View>
  );
}

const style = StyleSheet.create({
    containerHeader: {
        paddingTop: Platform.OS === 'ios' ? 60 : 50,
        backgroundColor: '#3B82F6',
        paddingBottom: 45,
    },
    texto: {
        textAlign: 'center',
        fontSize: 30,
        color: '#FFF', 
        fontWeight: 'bold', 
        letterSpacing: 1, 
    }
});

export default Header;