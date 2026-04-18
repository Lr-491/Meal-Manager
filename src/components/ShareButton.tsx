import { View, Text, Share, TouchableOpacity } from 'react-native'
import React from 'react'
import { Meal } from '../storage/meals'
import { colors } from '../constants/colors';
import { Ionicons } from '@expo/vector-icons';


type ShareButtonProps = {
    meals: Meal[];
}

const ShareButton = ({ meals }: ShareButtonProps) => {
    const handleShare = async () => {
        const totals = meals.reduce(
            (acc, meal) =>({
                calories: acc.calories + meal.calories,
                protein: acc.protein + meal.protein,
                carbs: acc.carbs + meal.carbs,
                fat: acc.fat + meal.fat,
            }),
            { calories: 0, protein: 0, carbs: 0, fat: 0 },
        );

        await Share.share({
             message: `Lawal Daily Summary\n\nCalories: ${totals.calories}\nProtein: ${totals.protein}g\nCarbs: ${totals.carbs}g\nFat: ${totals.fat}g\n\nMeals: ${meals.length} logged today`,
        })
    }
  return (
    <TouchableOpacity onPress={handleShare}>
      <Ionicons name='share-outline' size={24} color={colors.primary}/>
    </TouchableOpacity>
  )
}

export default ShareButton