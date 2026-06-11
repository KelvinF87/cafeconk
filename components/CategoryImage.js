import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export default function CategoryImage({ categoryImage, setCategoryImage, permission, requestPermission, showCamera, setShowCamera, pickImage }) {
  const showImageOptions = () => {
    Alert.alert(
      'Seleccionar imagen de categoría',
      '¿De dónde quieres obtener la imagen?',
      [
        { text: 'Cámara', onPress: () => {
          if (permission?.status !== 'granted') {
            requestPermission();
          }
          setShowCamera(true);
        }},
        { text: 'Galería', onPress: pickImage },
        { text: 'Cancelar', style: 'cancel' },
      ]
    );
  };

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Imagen de Categoría</Text>
      <Text style={styles.sectionDescription}>
        Selecciona o toma una foto para la categoría de tu cafetería
      </Text>
      
      <TouchableOpacity style={styles.imageContainer} onPress={showImageOptions}>
        {categoryImage ? (
          <Image source={{ uri: categoryImage }} style={styles.categoryImage} />
        ) : (
          <View style={styles.placeholderImage}>
            <Text style={styles.placeholderText}>+</Text>
            <Text style={styles.placeholderSubtext}>Agregar imagen</Text>
          </View>
        )}
      </TouchableOpacity>
      
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.actionButton} onPress={pickImage}>
          <Text style={styles.actionButtonText}>📷 Galería</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={() => {
          if (permission?.status !== 'granted') {
            requestPermission();
          }
          setShowCamera(true);
        }}>
          <Text style={styles.actionButtonText}>📸 Cámara</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    backgroundColor: 'white',
    margin: 15,
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  sectionDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  imageContainer: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 15,
  },
  categoryImage: {
    width: '100%',
    height: '100%',
  },
  placeholderImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ccc',
    borderStyle: 'dashed',
  },
  placeholderText: {
    fontSize: 50,
    color: '#999',
  },
  placeholderSubtext: {
    fontSize: 16,
    color: '#999',
    marginTop: 5,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#6F4E37',
    padding: 12,
    borderRadius: 8,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  actionButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
});