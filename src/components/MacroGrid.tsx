import { View, Text } from 'react-native';
import { Meal } from '../storage/meals';
import { globalStyles } from '../styles/global';
import MacroCard from './MacroCard';




type MaccroGridProps= {
    meals: Meal[];
}

const MacroGrid = ({ meals }: MaccroGridProps) => {
    const totals = meals.reduce(
        (acc, meal) => ({
            calories: acc.calories + meal.calories,
            protein: acc.protein + meal.protein,
            carbs: acc.carbs + meal.carbs,
            fat: acc.fat + meal.fat,
        }),
        {calories: 0, protein: 0, carbs: 0, fat: 0}
    )
  return (
    <View style={globalStyles.grid}>
        <MacroCard 
            label='Calories'
            value={`${totals.calories}`}
            goal='2,000'
            color='#ff6b6b'
        />
        <MacroCard 
            label='Protein'
            value={`${totals.protein}`}
            goal='150g'
            color='#4ecdc4'
        />
        <MacroCard 
            label='Glucides'
            value={`${totals.carbs}`}
            goal='250g'
            color='#ffd93d'
        /> 
        <MacroCard 
            label='Graisse'
            value={`${totals.fat}`}
            goal='2,000'
            color='#6bcb77'
        /> 
    </View>
  )
}

export default MacroGrid