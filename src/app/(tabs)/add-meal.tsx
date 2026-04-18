import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import React, { useState } from 'react';
import { globalStyles } from '@/src/styles/global';
import { colors } from '@/src/constants/colors';
import { addMeal } from '@/src/storage/meals';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';


const AddMeal = () => {
    const [ name, setName ] = useState('');
    const [ calories, setCalories ] = useState('');
    const [ protein, setProtein ] = useState('');
    const [ carbs, setCarbs ] = useState('');
    const [ fat, setFat ] = useState('');

    const handleAddMeal = async () => {
        // Vérification des entrées
        if ( !name || !calories ) {
            Alert.alert('Erreur', 'Veuiller saisir un répas et son calorie .');
            return;
        }

        // Sauvegade des données dans le localStorage
        await addMeal({
            name,
            calories: Number(calories),
            protein: Number(protein) || 0,
            carbs: Number(carbs) || 0,
            fat: Number(fat) || 0
        });

        // Vider les champs après sumission du formulaire
        setName('');
        setCalories('');
        setProtein('');
        setCarbs('');
        setFat('');

        // Envoie de la notification d'enregistrement
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        
        Alert.alert('Success', 'Meal added successfully');

        // retour à la page d'acceuil
        router.push('/')
    }
  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Ajouter un repas</Text>

      <TextInput 
        style={globalStyles.input}
        placeholder='Nom du répas'
        placeholderTextColor={colors.textSecondary}
        value={name}
        onChangeText={setName}
      />

    <TextInput 
        style={globalStyles.input}
        placeholder='Calories'
        placeholderTextColor={colors.textSecondary}
        keyboardType='numeric'
        value={calories}
        onChangeText={setCalories}
      />

      {/* Input sur une même ligne  horizental */}

      <View style={globalStyles.row}>
        <TextInput 
            style={[globalStyles.input, globalStyles.rowInput]}
            placeholder='Protein (g)'
            placeholderTextColor={colors.textSecondary}
            keyboardType='numeric'
            value={protein}
            onChangeText={setProtein}
        />

        <TextInput 
            style={[globalStyles.input, globalStyles.rowInput]}
            placeholder='Glucides (g)'
            placeholderTextColor={colors.textSecondary}
            keyboardType='numeric'
            value={carbs}
            onChangeText={setCarbs}
            />

        <TextInput 
            style={[globalStyles.input, globalStyles.rowInput]}
            placeholder='Gras (g)' 
            placeholderTextColor={colors.textSecondary}
            keyboardType='numeric'
            value={fat}
            onChangeText={setFat}
            />
      </View>

      <TouchableOpacity style={globalStyles.button} onPress={handleAddMeal}>
        <Text style={globalStyles.buttonText}>Ajouter un Répas</Text>
      </TouchableOpacity>
    </View>
  )
}

export default AddMeal