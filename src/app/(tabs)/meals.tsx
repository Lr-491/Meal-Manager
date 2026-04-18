import { View, Text, Alert, StyleSheet, ScrollView, TouchableOpacity } from 'react-native'
import React, { useCallback, useState } from 'react';
import { clearAll, getMeal, Meal } from '@/src/storage/meals'
import { useFocusEffect } from 'expo-router';
import { colors } from '@/src/constants/colors';
import { globalStyles } from '@/src/styles/global';
import MealItem from '@/src/components/MealItem';

const MealScreen = () => {
    const [ meals, setMeals ] = useState<Meal[]>([]);

    const loadMeals = async () => {
        const meals = await getMeal();
        setMeals(meals)
    };


    const handleClearAll = () => {
        Alert.alert('Clear All', 'Delete all meals?', [
            { text: 'Cancel', style: 'cancel'},
            {
                text: 'Delete',
                style: 'destructive',
                onPress: async() => {
                    await clearAll();
                    loadMeals();
                },
            },
        ]);
    };

    useFocusEffect(
        useCallback(() => {
            loadMeals()
        }, []),
    );


  return (
    <ScrollView style={globalStyles.container}>
        <View style={globalStyles.header}>
            <Text style={globalStyles.title}>Tous vos repas</Text>
            {/* Display le button clear all si seuleument si la liste existe ou est superieur à 0 */}
            {meals.length > 0 && (
                <TouchableOpacity style={{ alignItems: 'center'}} onPress={handleClearAll}>
                    <Text style={styles.clearButton}>Clear All Meals</Text>
                </TouchableOpacity>
            )}
        </View>

      {/* Display des repas si ça existe au cas contraire, on affiche un message qui dit d'enregistré un nouveau repas */}
      <View style={styles.list}>
        {meals.length === 0 ? (
            <Text style={globalStyles.empty}>Aucun Répas ajouter pour le moment .</Text>
            ) : (
                meals
                .map((meal) => (
                    <MealItem 
                        key={meal.id}
                        id={meal.id}
                        name={meal.name}
                        calories={meal.calories}
                        protein={meal.protein}
                        carbs={meal.carbs}
                        fat={meal.fat}
                        onDelete={loadMeals}
                    />
                ))
            )}
      </View>

    </ScrollView>
  )
}

export default MealScreen;

const styles = StyleSheet.create({
  list: {
    marginTop: 20,
    paddingBottom: 40,
  },
  clearButton: {
    color: colors.alert,
    fontSize: 16,
    fontWeight: '600',
  },
});
