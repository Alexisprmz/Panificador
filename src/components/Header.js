import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';

const Header = () => {
  return (
    <View style={style.containerHeader}>
      <Text style={style.texto}>PLANIFICADOR</Text>
    </View>
  );
}

const style = StyleSheet.create({
    containerHeader: {
        paddingTop: Platform.OS === 'ios' ? 20 : 50,
        backgroundColor: '#3B82F6',
        paddingBottom: 15,
    },
    texto: {
        textAlign: 'center',
        fontSize: 32,
        color: '#FFF', 
        fontWeight: Platform.OS === 'ios' ? '900' : 'bold', 
        letterSpacing: 1, 
    }
});

export default Header;