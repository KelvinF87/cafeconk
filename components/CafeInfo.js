import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput } from 'react-native';

export default function CafeInfo({ onNameChange, onDescriptionChange }) {
  const [cafeName, setCafeName] = useState('Café Bonito');
  const [cafeDescription, setCafeDescription] = useState('La mejor cafetería de la ciudad');

  useEffect(() => {
    if (onNameChange) onNameChange(cafeName);
    if (onDescriptionChange) onDescriptionChange(cafeDescription);
  }, []);

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Información de la Cafetería</Text>
      <Text style={styles.inputLabel}>Nombre:</Text>
      <TextInput
        style={styles.input}
        value={cafeName}
        onChangeText={setCafeName}
        placeholder="Nombre de tu cafetería"
      />
      <Text style={styles.inputLabel}>Descripción:</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        value={cafeDescription}
        onChangeText={setCafeDescription}
        placeholder="Describe tu cafetería"
        multiline
        numberOfLines={3}
      />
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
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
});