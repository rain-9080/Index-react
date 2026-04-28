import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.containerPrincipal}>
      
      {/* Cabeçalho */}
      <View style={styles.cabecalho}>
        <Text style={styles.tituloEtec}>ETEC ITANHAÉM</Text>
        <View style={styles.logoCpsContainer}>
          <Image 
            source={require('../../assets/images/logo.png')} 
            style={styles.logoCpsImage} 
          />
        </View>
      </View>

      {/* Box centralizado com o curso (o retângulo do seu desenho) */}
      <View style={styles.boxCurso}>
        <Text style={styles.textoCursoPequeno}>Informática</Text>
        <Text style={styles.textoCursoPequeno}>P/</Text>
        <Text style={styles.textoCursoGrande}>INTERNET</Text>
      </View>

      {/* Espaço para a Imagem inferior */}
      <View style={styles.espacoImagem}>
        <Image 
          source={require('../../assets/images/logo.png')} 
          style={styles.imagemDestaque}
        />
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  containerPrincipal: {
    flexGrow: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  cabecalho: {
    alignItems: 'center',
    marginBottom: 30,
  },
  tituloEtec: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  logoCpsContainer: {
    marginBottom: 10,
  },
  logoCpsImage: {
    width: 100,
    height: 50,
    resizeMode: 'contain',
  },
  boxCurso: {
    borderWidth: 2,
    borderColor: '#000',
    paddingVertical: 20,
    paddingHorizontal: 40,
    alignItems: 'center',
    width: '100%',
    marginBottom: 40,
  },
  textoCursoPequeno: {
    fontSize: 18,
    color: '#000',
  },
  textoCursoGrande: {
    fontSize: 32,
    fontWeight: 'bold',
    letterSpacing: 2,
    color: '#000',
  },
  espacoImagem: {
    marginTop: 20,
  },
  imagemDestaque: {
    width: 280,
    height: 200,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    resizeMode: 'cover',
  },
});